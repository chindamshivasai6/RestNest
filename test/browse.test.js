const test = require('node:test');
const assert = require('node:assert/strict');
const {browseOptions,averageRating}=require('../utils/browse');
test('combined category and literal search',()=>{const x=browseOptions({q:' a.b ',category:'Beaches',sort:'price-asc'});assert.equal(x.filter.category,'Beaches');assert.equal(x.sort,'price-asc');assert(x.filter.$or[0].title.test('A.B'));assert(!x.filter.$or[0].title.test('axb'));});
test('invalid query values ignored',()=>{assert.deepEqual(browseOptions({q:{$ne:''},category:['Rooms'],sort:'bad'}).filter,{});});
test('other includes missing categories',()=>{assert.equal(browseOptions({category:'Other'}).filter.$and[0].$or[1].category.$exists,false);});
test('rating averages and unrated',()=>{assert.equal(averageRating([{rating:3},{rating:5},null]),4);assert.equal(averageRating([]),null);});
test('seed categories valid',()=>{const cats=require('../utils/categories');const seed=require('../utils/seedCategories');assert.equal(Object.keys(seed).length,29);assert(Object.values(seed).every(c=>cats.includes(c)));});
