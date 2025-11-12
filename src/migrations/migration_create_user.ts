import mongoose from 'mongoose';
import connectDB from '../config/configdb';
import User from '../models/User';

const seedUsers = async (): Promise<void> => {
  try {
    await connectDB();

    const existingUsers = await User.countDocuments().exec();
    if (existingUsers > 0) {
      console.log('👀 Users already exist in database');
      return;
    }

    const sampleUsers = [
      {
        email: 'user1@gmail.com',
        password: 'password123',
        firstName: 'Nguyễn',
        lastName: 'Văn T',
        address: '123 Nguyễn Huệ, TP HCM',
        phoneNumber: '0123456789',
        gender: true,
        image: 'user1.jpg',
        roleId: 'admin',
        positionId: 'manager',
        name: 'Nguyễn Văn T',
        age: 25,
      },
      {
        email: 'user2@gmail.com',
        password: 'password456',
        firstName: 'Trần',
        lastName: 'Phân Tiến Anh',
        address: '456 Lê Lợi, TP HCM',
        phoneNumber: '0987654321',
        gender: true,
        image: 'user2.jpg',
        roleId: 'user',
        positionId: 'developer',
        name: 'Trần Phân Tiến Anh',
        age: 23,
      },
      {
        email: 'user3@gmail.com',
        password: 'password789',
        firstName: 'Hoàng',
        lastName: 'Văn A',
        address: '789 Đông Khởi, TP HCM',
        phoneNumber: '0912345678',
        gender: false,
        image: 'user3.jpg',
        roleId: 'user',
        positionId: 'designer',
        name: 'Hoàng Văn A',
        age: 24,
      },
    ];

    const result = await User.insertMany(sampleUsers);
    console.log(`🚀 Migration completed! Created ${result.length} users`);
  } catch (error) {
    console.error('❌ Migration error:', (error as Error).message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

void seedUsers();
