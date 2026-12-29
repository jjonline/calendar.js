const assert = require('node:assert/strict')
const calendar = require('..')

// 以仓库的农历表为准，检查公历转农历和反向转换使用相同的日期范围。
for (const [solar, lunar] of [
  [[2102, 2, 16], [2101, 12, 29]],
  [[2102, 2, 17], [2102, 1, 1]],
  [[2500, 1, 31], [2500, 1, 1]],
  [[3000, 12, 31], [3000, 11, 14]],
  [[1900, 1, 31], [1900, 1, 1]],
  [[1900, 2, 28], [1900, 1, 29]]
]) {
  const result = calendar.solar2lunar(...solar)
  assert.equal(result.lunarDate, lunar.join('-'))
  assert.equal(calendar.lunar2solar(...lunar).date, solar.join('-'))
}

const leap = calendar.lunar2solar(2104, 5, 1, true)
assert.equal(leap.lunarDate, '2104-5-1')
assert.equal(leap.isLeap, true)
assert.equal(calendar.solar2lunar(1900, 1, 30), -1)
assert.equal(calendar.lunar2solar(1900, 1, 30), -1)
assert.equal(calendar.lunar2solar(3000, 11, 15), -1)
assert.equal(calendar.solar2lunar(3001, 1, 1), -1)
