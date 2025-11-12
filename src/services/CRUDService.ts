import bcrypt from 'bcryptjs';
import User, { UserDocument } from '../models/User';

const salt = bcrypt.genSaltSync(10);

export interface CreateUserInput {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  address?: string;
  phoneNumber?: string;
  gender?: string | boolean;
  roleId?: string;
}

export interface UpdateUserInput {
  id: string;
  firstName?: string;
  lastName?: string;
  address?: string;
}

const hashUserPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, salt);
};

export const createNewUser = async (data: CreateUserInput): Promise<string> => {
  if (!data.email || !data.password) {
    throw new Error('Email và mật khẩu là bắt buộc');
  }

  const hashPasswordFromBcrypt = await hashUserPassword(data.password);
  const gender = typeof data.gender === 'string' ? data.gender === '1' : Boolean(data.gender);

  await User.create({
    email: data.email,
    password: hashPasswordFromBcrypt,
    firstName: data.firstName,
    lastName: data.lastName,
    address: data.address,
    phoneNumber: data.phoneNumber,
    gender,
    roleId: data.roleId,
  });

  return 'OK create a new user successfully';
};

export const getAllUser = async (): Promise<UserDocument[]> => {
  return User.find({}).exec();
};

export const getUserInfoById = async (userId: string): Promise<UserDocument | null> => {
  return User.findById(userId).exec();
};

export const updateUser = async (data: UpdateUserInput): Promise<UserDocument[] | undefined> => {
  const user = await User.findByIdAndUpdate(
    data.id,
    {
      firstName: data.firstName,
      lastName: data.lastName,
      address: data.address,
    },
    { new: true }
  ).exec();

  if (!user) {
    return undefined;
  }

  return User.find({}).exec();
};

export const deleteUserById = async (userId: string): Promise<void> => {
  await User.findByIdAndDelete(userId).exec();
};
