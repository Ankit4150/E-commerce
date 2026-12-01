const revieModel=require("../../models/reviews")

async function reviewDelete(req,res){
  try{
 


    const {reviewId,userid}=req.body;
    const userId = req.userId; 


    console.log("review id " ,req.body)
     const detetereview=await  revieModel.findOneAndDelete({$and:[{_id:reviewId},{userId:userId}]});
     console.log("dalete review",detetereview)
       if(!detetereview){
       return  res.json({
           message:"unauthorized",
           success:false,
           error:true,
        })
       }

       res.json({
      message: "Review deleted successfully",
      success: true,
      error: false
    });
  }catch(err){
          res.status(400).json({
            message:err.message,
            error:true,
            success:false
        })
    }
}

module.exports=reviewDelete;