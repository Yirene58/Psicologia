import type { Request, Response } from 'express'
import { validationResult } from 'express-validator'
import slug from 'slug'
import User from "../models/User"
import { checkPassword, hashPassword } from '../utils/auth' 

export const createAccount = async (req: Request , res: Response) => {

    const { email, password } = req.body
    
    // Verificar si el usuario ya existe
    const userExists = await User.findOne({ email })
    if (userExists){
        const error = new Error("El Usuario ya se encuentra registrado")
        return res.status(409).json({ error: error.message })
    } 

    // Crear handle y verificar si ya existe
    const handle = slug(req.body.handle, '_')
    const handleExists = await User.findOne({ handle })
    if (handleExists){
        const error = new Error("El handle ya está en uso")
        return res.status(409).json({ error : error.message })
    }

    // Crear nuevo usuario
    const user = new User(req.body)
    user.password = await hashPassword(password)
    user.handle = handle 
    
    await user.save()
    return res.status(201).send('Registro creado existosamente')
}


export const login = async (req: Request ,res: Response) =>{

    const { email, password } = req.body

    // Revisar si el usuario existe
    const user = await User.findOne({ email })
    if (!user){
        const error = new Error("El usuario no existe")
        return res.status(404).json({ error: error.message })
    }

    // Comprobar el password
    const isPasswordCorrect = await checkPassword(password, user.password)
    if (!isPasswordCorrect){
        const error = new Error("Password incorrecto.")
        return res.status(401).json({ error: error.message })
    }

    res.send('Autenticado...')
}

