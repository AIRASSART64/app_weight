module.exports = (req, res)=>{
    
    res.status(404).json({
        success: false,
        message: "Cette ressource n'exite pas",
        data: null
    });
};