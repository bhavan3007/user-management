const db = require("../db");
const bcrypt = require("bcrypt");

exports.getAdminProfile = (req, res) => {

  const adminId = req.user.id;

  const query = "SELECT id,name,email FROM users WHERE id=? AND role='admin'";

  db.query(query,[adminId],(err,result)=>{

    if(err) return res.status(500).json(err);

    res.json(result[0]);

  });

};



exports.updateAdminProfile = (req,res)=>{

  const adminId = req.user.id;

  const {name,email} = req.body;

  const query="UPDATE users SET name=?,email=? WHERE id=?";

  db.query(query,[name,email,adminId],(err)=>{

    if(err) return res.status(500).json(err);

    res.json({message:"Profile updated successfully"});

  });

};



exports.changePassword = async (req,res)=>{

  const adminId=req.user.id;

  const {currentPassword,newPassword}=req.body;

  const query="SELECT password FROM users WHERE id=?";

  db.query(query,[adminId],async(err,result)=>{

    if(err) return res.status(500).json(err);

    const user=result[0];

    const match=await bcrypt.compare(currentPassword,user.password);

    if(!match){
      return res.status(400).json({message:"Current password incorrect"});
    }

    const hashedPassword=await bcrypt.hash(newPassword,10);

    db.query(
      "UPDATE users SET password=? WHERE id=?",
      [hashedPassword,adminId],
      (err)=>{
        if(err) return res.status(500).json(err);

        res.json({message:"Password updated"});
      }
    );

  });

};