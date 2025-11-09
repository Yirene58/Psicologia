import mongoose, { Schema } from 'mongoose';

interface IUser {
    handle: string
    name: string;
    apellido: string;
    email: string;
    telefono: number;
    password: string;
}

const userSchema = new Schema<IUser>({

     handle: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },

    name: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    apellido: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    telefono: {
        type: Number,
        required: true,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    }
});

const User = mongoose.model<IUser>('User', userSchema);
export default User;
