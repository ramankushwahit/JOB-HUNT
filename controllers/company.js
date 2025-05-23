import {Company} from "../models/company.js"

export const registerCompany = async (req , res ) =>{
    try{
     const {name} = req.body;
     // Check if companyName is provided
    if(!name){
       return res.status(400).json({
            message : "fill company name",
            success : false
        });
    }
    // Check if the company already exists
    let company = await Company.findOne({ name});
    if(company){
       return res.status(400).json({
            message : "you can't register same company",
            success : false
        });
    }
     // Create the new company
    company = await Company.create({
         name,
        userId : req.id
    });
    
    //respond with success
    return res.status(201).json({
        message:"company registered successfully",
        company,
        success:true
    });

    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            message : "An error occurred while registering the company",
            success : false
    });
    }
}


export const getCompany = async(req , res)=>{
    try{
         const userId = req.id;
         const companies = await Company.find({userId});
         if(!companies){
           return res.status(400).json({
                message : "company not found",
                success :false
            })
         }
       return res.status(200).json({
          message : "company found",
          companies,
          success : true
       })

    }catch(error){
        console.error(error);
        return res.status(500).json({
            message : "Cannot get company",
            success : false
    });
    }
}

// get company by id

export const getCompanyById = async (req , res)=>{
try{
    const companyId = req.params.id;
    const company = await Company.findById(companyId);
    if(!company){
          return res.status(404).json({
            message:"company not found",
            success : false
          })
    }
    //if found
    return res.status(200).json({
        message : "company found congrats",
        company,
        success : true
    })

}catch(error){
     console.log(error);
     
}
}


export const updatecompany = async(res , req)=>{
    try{
        const { name , description, website, location  } = req.body;
        const file = req.file;
      // cloudinary
     if(!name){
        return res.status(400).json({
            message : "fill up all fields",
            success : false
        })
     }
    const updateData = { name , description, website, location };

    const company = await Company.findByIdAndUpdate(req.params.id , updateData, {new : true});

    if(!company){
        return res.status(404).json({
            message:"Company not found",
            success : false
        })
    }
    
    return res.status(200).json({
        message : "company infomation updated",
        success : true
    })
         
    }catch(error){
        console.log(error);
    };

}



















