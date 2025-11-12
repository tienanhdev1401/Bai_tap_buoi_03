import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import connectDB from '../config/configdb';
import User from '../models/User';

dotenv.config();

const sampleUsers = [
  {
    email: 'user1@gmail.com',
    password: bcrypt.hashSync('password123', 10),
    firstName: 'Nguyễn',
    lastName: 'Hữu Trung',
    address: '123 Nguyễn Huệ, TP HCM',
    phoneNumber: '0123456789',
    gender: true,
    image: 'user1.jpg',
    roleId: '1',
    positionId: 'manager',
    name: 'Nguyễn Hữu Trung',
    age: 25,
  },
  {
    email: 'user2@gmail.com',
    password: bcrypt.hashSync('password456', 10),
    firstName: 'Trần',
    lastName: 'Phân Tiến Anh',
    address: '456 Lê Lợi, TP HCM',
    phoneNumber: '0987654321',
    gender: false,
    image: 'user2.jpg',
    roleId: '2',
    positionId: 'developer',
    name: 'Trần Phân Tiến Anh',
    age: 23,
  },
  {
    email: 'user3@gmail.com',
    password: bcrypt.hashSync('password789', 10),
    firstName: 'Hoàng',
    lastName: 'Văn A',
    address: '789 Đông Khởi, TP HCM',
    phoneNumber: '0912345678',
    gender: true,
    image: 'user3.jpg',
    roleId: '3',
    positionId: 'designer',
    name: 'Hoàng Văn A',
    age: 24,
  },
];

const seedDatabase = async (): Promise<void> => {
  try {
    await connectDB();
    console.log('✅ Kết nối MongoDB thành công');

    await User.deleteMany({});
    console.log('🗑️  Đã xóa dữ liệu cũ');

    const result = await User.insertMany(sampleUsers);
    console.log(`✅ Tạo ${result.length} users mẫu thành công!`);

    const users = await User.find({}).lean();
    console.log('\n📋 Danh sách users:');
    console.table(users);
  } catch (error) {
    console.error('❌ Lỗi:', (error as Error).message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
};

void seedDatabase();
