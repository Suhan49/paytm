const express = require("express");
const zod = require("zod");
const { User,Account } = require("../db");
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config");
const  {authMiddleware}  = require("../middleware");


const router = express.Router();

const signupBody = zod.object({
    username: zod.string().email(),
	firstName: zod.string(),
	lastName: zod.string(),
	password: zod.string()
})

router.post("/signup", async (req, res) => {
    const { success } = signupBody.safeParse(req.body)
    if (!success) {
        return res.status(411).json({
            message: " Incorrect inputs"
        })
    }

    const existingUser = await User.findOne({
        username: req.body.username
    })

    if (existingUser) {
        return res.status(411).json({
            message: "Email already taken/Incorrect inputs"
        })
    }

    const user = await User.create({
        username: req.body.username,
        password: req.body.password,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
    })
    const userId = user._id;

    await Account.create({
        userId,
        balance : 1 +  Math.random()* 10000
    })

    const token = jwt.sign({
        userId
    }, JWT_SECRET);

    res.json({
        message: "User created successfully",
        token: token,
         firstName: user.firstName,
          userId: user._id,
    })
})

const signinBody = zod.object({
    username: zod.string().email(),
    password: zod.string()
})

router.post("/signin", async (req, res) => {

    const { success } = signinBody.safeParse(req.body)

    if (!success) {
        return res.status(411).json({
            message: "Incorrect inputs"
        })
    }

    const user = await User.findOne({
        username: req.body.username
    });

    // email does not exist
    if (!user) {
        return res.status(411).json({
            message: "Email does not exist"
        })
    }

    // password wrong
    if (user.password !== req.body.password) {
        return res.status(411).json({
            message: "Incorrect password"
        })
    }

    const token = jwt.sign({
        userId: user._id
    }, JWT_SECRET);

    res.json({
        token: token,
        userId: user._id,
        firstName: user.firstName
    })
})


// const signinBody = zod.object({
//     username: zod.string().email(),
// 	password: zod.string()
// })

// router.post("/signin", async (req, res) => {
//     const { success } = signinBody.safeParse(req.body)
//     if (!success) {
//         return res.status(411).json({
//             message: "Incorrect inputs"
//         })
//     }

//     const user = await User.findOne({
//         username: req.body.username,
//         password: req.body.password
//     });

//     if (user) {
//         const token = jwt.sign({
//             userId: user._id
//         }, JWT_SECRET);
  
//         res.json({
//             token: token,
//            // userId: user._id
//            userId: user._id,
//            firstName: user.firstName
//         })
//         return;
//     }

    
//     res.status(411).json({
//         message: "Error while logging in"
//     })
// })


const updateBody = zod.object({
	password: zod.string().optional(),
    firstName: zod.string().optional(),
    lastName: zod.string().optional(),
})

router.put("/", authMiddleware, async (req, res) => {
    const { success } = updateBody.safeParse(req.body)
    if (!success) {
        res.status(411).json({
            message: "Error while updating information"
        })
    }

		await User.updateOne({ _id: req.userId }, req.body);
	
    res.json({
        message: "Updated successfully"
    })
})


router.get("/bulk", async (req, res) => {
    const filter = req.query.filter || "";

    const users = await User.find({
        $or: [{
            firstName: {
                "$regex": filter
            }
        }, {
            lastName: {
                "$regex": filter
            }
        }]
    })

    res.json({
        user: users.map(user => ({
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            _id: user._id
        }))
    })
})

module.exports = router;



// const inputValue = zod.object({
//     username : zod.string().email(),
//     password : zod.string()
// })

// router.post("/signin", async (req,res) => {
//     const inputs = inputValue.safeParse(req.body);
//     if(!inputs){
//         return res.status(411).json({
//             message : "incorrect crientials"
//         })
//     }

//     const oldUSer = await User.findOne({
//         username : req.body.username,
//         password : req.body.password
//     })

//     if(oldUSer){
//         const token = jwt.sign({
//             userId : user._id
//         },JWT_SECRET)
//         res.json({
//             token : token
//         })
//         return
//     }
    
//          res.status(411).json({
//             message : "incorrect values "
//         })
// })

// const inputs = zod.object({
//     username : zod.string().email(),
//     password : zod.string(),
//     firstname : zod.string(),
//     lastname : zod.string()
// })


// router.post("/signup",async (req,res) => {
//     const {Data} = inputs.safeParse(req.body);
//     if(!Data){
//         return res.status(411).json({
//             message : "Incorrect crienditials"
//         })
//     }
//     const oldUser = await User.findOne({
//         username : req.body.username
//     })
//     if(oldUser){
//         return res.status(411).json({
//             message : "User already exists"
//         })
//     }

//     const newUser = await User.create({
//         username : req.body.username,
//         password : req.body.password,
//         firstname : req.body.firstname,
//         lastname : req.body.lastname
//     })

//     const userId = newUser._id;

//     const token = jwt.sign({
//         userId
//     },JWT_SECRET)

//     return res.status(200).json({
//         message : "successfully signuped",
//         token
//     })
// })

// const inputData = zod.object({
//     username : zod.string().email(),
//     password : zod.string(),
//     firstname : zod.string(),
//     lastname : zod.string()
// })

// router.post("/signup", (req,res) => {
//     const Data = inputData.safeParse(req,res);
//     if(!Data){
//        return  res.status(411)({
//             message : "incorrect cridentials"
//         })
//     }

//     const oldUser = User.findOne({
//         username : req.body.username
//     })

//     if(!oldUser){
//         return res.status(411)({
//             message : "email already exists"
//         })
//     }

//     const currentUser = User.create({
//         username : req.body.username,
//         password : req.body.password,
//         firstname : req.body.password,
//         lastname :  req.body.lastname
//     })

//     const UserId = currentUser._id

//     const token = jwt.sign({
//         UserId
//     },JWT_SECRET);

//     res.status(200)({
//         message : "User successfully created account",
//         token
//     })
// })

// const update = zod.object({
//     password : zod.string().optional(),
//     firstname : zod.string().optional(),
//     lastname : zod.string().optional(),
// })
// router.put("/",authMiddleware, async(req,res) => {
//     const updating = update.safeParse(req.body)
//     if(!updating){
//         res.status(411).json({
//             message : "Error while updating information"
//         })
//     }

//     await User.updateOne({_id:req.userId},req.body);

//     res.json({
//         message : "Updated Successfully"
//     })
// })

// router.get("/bulk",async(req,res) => {
//     const filter = req.query.filter || "";

//     const users =await User.find({
//         $or : [{
//             firstname : {
//                 "$regex" : filter
//             },
//         },{
//             lastname : {
//                 "$regex" : filter
//             }
//         }]
//     })

//     res.json({
//         user : users.map(user => ({
//             username : user.username,
//             firstname : user.firstname,
//              lastname : user.lastname,
//                _id : user._id,
//         }))
//     })
// })

