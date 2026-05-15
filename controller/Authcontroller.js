import Role from "../model/Role.js";
import User from "../model/User.js";
import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken"

function generateAccessToken(id,role){  
    const payload = {
        id,
        role
    }
    return jwt.sign(payload,process.env.secret_key ,{expiresIn:"24h"})
}


class Authcontroller{
    async register(req,res){
        try{
            const {username,password} = req.body
            const candidate = await User.findOne({username})
            if(candidate){
                return res.status(400).json({message:"такой пользователь уже существует"})
            }
            const userRole = await Role.findOne({value:"USER"})
            if(!userRole){
                return res.status(400).json({message:"Сначала вызовите GET /auth/createRoles"})
            }
            const hashPassword = bcrypt.hashSync(password,7)
            const user = new User({username, password:hashPassword, role:[userRole.value]})
            await user.save()
            return res.status(201).json({message:"user is created"})
        }catch(e){
            console.log(e);
            res.status(400).json({massage:"error in register"})
        }   
    }
    async login(req,res){
        try{
            const {username,password} = req.body
            const candidate = await User.findOne({username})
            if(!candidate){
                return res.status(400).json({message:"такого пользователя нет"})
            }
            const validPassword = bcrypt.compareSync(password,candidate.password)
            if(!validPassword){
                return res.status(400).json({message:"invaid password"})
            }
            const token = generateAccessToken(candidate._id, candidate.role)
            return res.json({token})

        }catch(e){
            console.log(e);
            res.status(400).json({massage:"error in login"})
        }   
    }
    async getAllUser(req,res){
        try{
            const users = await User.find()
            res.json(users)
        }catch(e){
            console.log(e);
            res.status(400).json({massage:e})
        }   
    }
    async createRoles(req,res){
        try{
            const roles = ["USER", "ADMIN"]
            for (const value of roles) {
                const exists = await Role.findOne({ value })
                if (!exists) await Role.create({ value })
            }
            return res.json({ message: "Роли USER и ADMIN созданы" })
        }catch(e){
            console.log(e);
            res.status(400).json({massage:e})
        }   
    }
}

export default new Authcontroller()