import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { credentials, projects, projectPath, resumes } from '../src/editorial/content.js'
import { preparePrint, computerTime } from '../src/editorial/ink.js'

test('each case study has a unique deep link handled by Vercel', () => {
  const paths = projects.map(projectPath)
  assert.equal(new Set(paths).size, paths.length)
  const { rewrites } = JSON.parse(readFileSync('vercel.json', 'utf8'))
  assert.ok(rewrites.some(rule => rule.source === '/projects/:slug' && rule.destination === '/index.html'))
  for (const project of projects) {
    assert.match(projectPath(project), /^\/projects\/[a-z0-9-]+$/)
    if (project.repository) assert.equal(new URL(project.repository).hostname, 'github.com')
    if (project.art) {
      assert.ok(project.workflow.length > 0)
      assert.equal(readFileSync('public/art/' + project.art + '.webp').toString('ascii', 8, 12), 'WEBP')
    }
  }
})

test('all three hiring tracks and the general résumé download separate PDF files', () => {
  const files = ['public/resume.pdf', ...resumes.map(([, , slug]) => 'public/resumes/azim-sarwad-' + slug + '.pdf')]
  const documents = files.map(path => readFileSync(path))
  for (const pdf of documents) assert.equal(pdf.toString('ascii', 0, 5), '%PDF-')
  assert.equal(new Set(documents.map(doc => doc.toString('base64'))).size, 4)
})

test('ink builds gradually, follows the timing map and preserves transparency', () => {
  const timing = new Uint8ClampedArray([0,0,0,255, 255,0,0,255, 0,0,0,255])
  const art = new Uint8ClampedArray([5,20,50,120, 5,20,50,255, 0,0,0,0])
  const frames = []
  let data
  const context = {
    canvas: { width: 3, height: 1 },
    drawImage(image) { data = image.slice() },
    clearRect() {},
    getImageData() { return { data } },
    putImageData(pixels) { frames.push([pixels.data[3], pixels.data[7], pixels.data[11]]) },
  }
  const draw = preparePrint(context, art, timing, 'cloud-computer', 3050)
  for (const t of [0, 90, 1200, 3050]) draw(t)
  assert.deepEqual(frames[0], [0, 0, 0])
  assert.ok(frames[1][0] > 0 && frames[1][0] < 120)
  assert.deepEqual(frames[2], [120, 0, 0])
  assert.deepEqual(frames[3], [120, 255, 0])
})

test('the flight path does not leave a blank strip across the monitor', () => {
  const width = 580
  const map = new Uint8ClampedArray(width * 454 * 4).fill(78)
  for (let row = 84; row <= 92; row++) map[(row * width + 260) * 4] = 224
  map[(113 * width + 162) * 4] = 216
  for (let row = 84; row <= 92; row++) assert.equal(computerTime(map, width, 260, row), 78)
  assert.equal(computerTime(map, width, 162, 113), 216)
})

test('only the AWS project links to repository evidence', () => {
  for (const project of projects) {
    assert.ok(project.focus && project.tools.length >= 3)
    assert.ok(project.notes.length >= 4)
    if (project.slug === 'aws-three-tier-architecture') {
      assert.equal(project.repository, 'https://github.com/Azim6917/aws-three-tier-architecture')
      assert.deepEqual(project.notes.map(note => note[3]), [
        'README.md#network', 'README.md#security-groups', 'README.md#database-and-servers', 'README.md#testing',
      ])
    } else {
      assert.equal(project.repository, undefined)
      const hostname = project.slug === 'brainnex' ? 'www.brainnex.app' : 'gearup-in.vercel.app'
      assert.equal(new URL(project.demo).hostname, hostname)
      for (const note of project.notes) assert.equal(note.length, 2)
    }
  }
})

test('each certification has a description, issuer and unique verification page', () => {
  assert.deepEqual(credentials.map(item => item.id), ['practitioner', 'restart', 'upgrad'])
  assert.equal(new Set(credentials.map(item => item.url)).size, 3)
  for (const item of credentials) {
    assert.ok(item.title && item.issuer && item.date && item.description)
    const link = new URL(item.url)
    assert.equal(link.protocol, 'https:')
    assert.equal(link.hostname, item.id === 'upgrad' ? 'certificate.givemycertificate.com' : 'www.credly.com')
  }
})
