import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from './helper.js';

test('hủy lịch chưa bắt đầu thì thành công (200)', async (t) => {
  const app = await startApp(t, '2030-01-15T10:00');
  const created = await app.book('2030-01-15', '11:00', '12:00');
  assert.equal(created.status, 201);

  const res = await app.cancel(created.body.id);
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'Đã hủy');
});

test('hủy lịch đúng giờ bắt đầu bị từ chối (409), giữ nguyên Đã đặt', async (t) => {
  const app = await startApp(t, '2030-01-15T10:00');
  const created = await app.book('2030-01-15', '10:00', '11:00');
  assert.equal(created.status, 201);

  const res = await app.cancel(created.body.id);
  assert.equal(res.status, 409);
  const [saved] = await app.list();
  assert.equal(saved.status, 'Đã đặt');
});

test('hủy lịch đã qua bị từ chối (409), giữ nguyên Đã đặt', async (t) => {
  const app = await startApp(t, '2030-01-15T10:00');
  const created = await app.book('2030-01-14', '09:00', '10:00');
  assert.equal(created.status, 201);

  const res = await app.cancel(created.body.id);
  assert.equal(res.status, 409);
  const [saved] = await app.list();
  assert.equal(saved.status, 'Đã đặt');
});

test('hủy lịch không tồn tại trả 404', async (t) => {
  const app = await startApp(t, '2030-01-15T10:00');
  const res = await app.cancel(999);
  assert.equal(res.status, 404);
});
