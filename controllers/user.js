import {User} from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";



export const register = async (req, res) => {
  console.log("i am called");
  
  try {
    const { fullname, email, phoneNumber, password, role } = req.body;
  
    
    if (!fullname || !email || !phoneNumber || !password || !role) {
      return res.status(400).json({
        message: "Something is missing",
        success: false,
      });
    }

    // find unique id
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: " user already exist with this email.",
        success: false,
      });
    }

    // hash passward
    const hashedPassword = await bcrypt.hash(password, 10);

     const saved =await User.create({
      fullname,
      email,
      phoneNumber,
      password: hashedPassword,
      role,
    });
    console.log(saved);
    
   
    return res.status(200).json({
      message: "Account created successsfully",
      success: true,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message : "could not register",
      success  : false
    })
  }
};


export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!password || !email || !role) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    // check email already exist or not
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Incorrect email or password",
        success: false,
      });
    }

    // check password correct or not
    const ispasswordMatched = await bcrypt.compare(password, user.password);
    if (!ispasswordMatched) {
      return res.status(400).json({
        message: "Password is incorrect",
        success: false,
      });
    }

    // check role of user correct or not
    if (role !== user.role) {
      return res.status(400).json({
        message: "Account does't exist with current role.",
        success: false,
      });
    }

    // generate token
    const tokenData = {
      userId: user._id,
    };
    const token = await jwt.sign(tokenData, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });

    user = {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        profile: user.profile
    }

    return res.status(200).cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        httpsOnly: true,
        sameSite: "strict",
      })
      .json({
        message: `Welocome back ${user.fullname}`,
        user,
        success: true
      });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message : "could not login",
      success  : false
    })
  }
};


export const logout = async(req , res)=>{

try{
return res.status(200).cookie("token" , "" , {maxAge:0}).json({
    message : "Logged out successfully",
    success:true
})


}catch(error){
    console.log(error); 
    return res.status(500).json({
      message : "could not logout",
      success  : false
    })  
};
};


export const updateProfile = async (req , res) => {
  try{
    const { fullname , email , phoneNumber , bio , skills } = req.body;
    const file = req.file;

     // cludinary
     let skillsArray;
     if(skills){
        skillsArray = skills.split(",");
     }
    
       const userId = req.id;     // middleware 
     let user = await User.findById(userId);
    
     if(!user){
        return res.status(400).json({
            message : "User not found",
            success : false
        });
     }
      
     // updating data
     if(fullname) user.fullname = fullname
     console.log(fullname);
     
     if(email) user.email = email
     if(phoneNumber) user.phoneNumber = phoneNumber
     if(bio) user.profile.bio = bio
     if(skills) user.profile.skills = skillsArray

      // resume comes later
     

   await user.save();
   const updateuser = {
     _id : user._id,
     fullname : user.fullname,
     email : user.email,
     phoneNumber :user.phoneNumber,
     role : user.role,
     profile : user.profile
   }

   return res.status(200).json({
    message : "Profile updated successfully",
    user : updateuser,
    success : true
   })
   

  }catch(error){
    console.log(error);
    return res.status(500).json({
      message : "could not update",
      success  : false
    })
    
  };


};