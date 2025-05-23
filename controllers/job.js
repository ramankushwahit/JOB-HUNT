import { Company } from "../models/company.js";
import {Job} from "../models/job.js"

//for admin
export const postJob = async ( req ,res )=>{
try{
    const {title , description , requirements , salary , location , jobType , experience , position , companyId } = req.body;
    const userId = req.id;

   if(!title || !description  || !requirements || !salary || !location || !jobType || !experience || !position || !companyId ){
         return res.status(400).json({
            message : "All fields are required",
            success : false
         });
   }

   const job = await Job.create({
     title,
     description,
     requirements:requirements.split(","),
     salary:Number(salary),
     location,
     jobType,
     experience,
     position,
     companyId,
     create_by : userId
   });
        
   return res.status(201).json({
        message: "new job created successfully",
        job,
        success : true
   })

}catch (error){
    console.error(error);
    return res.status(500).json({
        message: "An error occurred while creating the job",
        success: false,
    });
}
}


export const getAlljobs = async(req , res)=>{
     try{
       const keyword = req.query.keyword || "";
       const query = {
         $or : [
            {title:{$regex:keyword , $options:"i"}},
            {description:{$regex:keyword , $options:"i"}}
         ]
       };
     
     const jobs = await Job.find(query).populate({
        path : "companyId"
     }).sort({createdAt:-1});
     // Check if jobs array is empty
     if(!jobs){
        return res.status(404).json({
            message : "jobs  not found.",
            success : false
        })
     };
      // Return jobs if found
     return res.status(200).json({
        jobs,
        success : true
     })


     }catch(error){
        console.error(error); // Log the error for debugging
        return res.status(500).json({
          message: "An error occurred while retrieving jobs.",
          success: false 
        });
     }
}

//user
export const getJobById = async(req , res)=>{
try{
    
    const jobId = req.params.id;
    const job = await Job.findById(jobId);
   if(!job){
    return res.status(400).json({
        message : "this job not found",
        success: true
    });
   }

  return res.status(200).json({
    message: "job found",
    job,
    success : true
  })


}catch(error){
    console.log(error);
    
}
}


//how many jobs admin created 
export const getAdminJobs = async(req , res)=>{

try{
    const adminId = req.id;
    const jobs = await Job.find({created_by : adminId}).populate({
         path : "companyId",
         createdAt : -1
    })

if(!jobs){
    return res.status(400).json({
        message : "jobs not found sorry",
        success : false
    })
}

 return res.status(200).json({
    message : "job found great success",
    jobs,
    success : true
 })

}catch(error){
   console.log(error);
   
}

}




