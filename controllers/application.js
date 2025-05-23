import { Application } from "../models/application.js";
import {Job} from "../models/job.js";

export const applyjobs = async (req , res)=>{
 try{

    const userId = req.id;
    const jobId = req.params.id;
    if(!jobId){
        return res.status(400).json({
            message : "job id is required ",
            success : false
        });
    }
   
    // check user already applied or not
    const existingApplication = await Application.findOne({job:jobId , applicant :userId});

    if(existingApplication){
        return res.status(400).json({
            message:"you have already applied for this job",
            success : false
        })
    }

    // check if job exist 
    const job = await Job.findById(jobId)
    if(!job){
         return res.status(404).json({
            message: "Job not found",
            success : false
         })
    }

   // create a new application
   const newApplication = await Application.create({
      job:jobId,
      applicant:userId,
   });

    job.applications.push(newApplication.id);
    await job.save();
    return res.status(201).json({
        message:"job applied successfully",
        success:true
    })

    
 }catch(error){
      console.error(error);
      return res.status(500).json({
        message : "facing problem while applying",
        success : false
      });
 }

}


export const getAppliedJobs = async(req , res )=>{
try{
     const userId = req.id;
     const application = await Application.find({applicant : userId}).sort({createdSAt:-1}).populate({
         path:"job",
         options : {sort:{createdAt:-1}},
         populate :{
            path:'companyId',
            options : {sort:{createdAt:-1}},
         }
     });

     if(!application){
        return res.status(404).json({
            message : "no application",
            success : false
        });
     }

     return res.status(200).json({
        message : " your Application is here ",
        application,
        success : true
     })

}catch(error){
    console.error(error);
    return res.status(500).json({
        message: "some error occured cannot provide application",
        success: false
    })
}
}


//admin will see how many user have applied
export const getApplicants = async(req , res)=>{
try{

    const jobId = req.params.id;
    const job = await Job.findById(jobId).populate({
        path:'applications',
        options : {sort:{createdAt:-1}},
        populate :{
            path: "applicant"
        }
   });

  if(!job){
    return res.status(404).json({
        message : "can not get the job",
        success: false
    })
}
  
return res.status(200).json({
    message : "here is your jobapplicant",
    job,
    success : true
})



}catch(error){
   console.error(error);
   return res.status(500).json({
     messaege : "Cannot get applicants",
     success : true
   })
}
}


export const updateStatus = async(req , res)=>{
try{
    const {status} = req.body;
    const applicationId = req.params.id;
    
    if(!status){
        return res.status(400).json({
            message : "fill status field",
            success : false
        });
    }

    // find the application by applicant id
    const application  = await Application.findOne({_id:applicationId});
     if(!application){
        return res.status(404).json({
            message: 'Application not found',
            success : false
        });
     }

     application.status = status.toLowerCase();
     await application.save();
 
     return res.status(200).json({
        message : "status updated successfully",
        // application,
        success : false
     })

}catch(error){
 console.error(error);
 return res.status(500).json({
    message : "failed to display your application status",
    success : false
 })
}

}