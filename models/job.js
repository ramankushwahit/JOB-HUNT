import { application } from "express";
import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({

title:{
   type:String,
   required:true,
},

description:{
    type:String,
    required:true,
},

requirements:[{
    type:String
}],

salary:{
    type:Number,
    required:true
},

experience:{
    type : Number,
    require :true
},

location:{
    type:String,
    required:true
},

jobType:{
    type:String,
    required:true
},

position:{
    type:Number,
    required:true
},

companyId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'Company',
    required : true
},

// created_by:{
//     type:mongoose.Schema.Types.ObjectId,
//     ref:'User',
//     required : true
// },

applications:[
   {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Application',
   }
]

},{timestamps:true});

export const Job = mongoose.model("Job" , JobSchema)