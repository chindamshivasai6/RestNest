require('dotenv').config();
const mongoose = require('mongoose');
const Listing = require('../models/listing');
const categories = require('../utils/seedCategories');
async function main(){ await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/restnest'); let updated=0; for(const [title,category] of Object.entries(categories)){ const result=await Listing.updateMany({title,category:{$exists:false}},{$set:{category}});updated+=result.modifiedCount; } const result=await Listing.updateMany({category:{$exists:false}},{$set:{category:'Other'}}); console.log('Categories updated:',updated+result.modifiedCount); }
main().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>mongoose.disconnect());
