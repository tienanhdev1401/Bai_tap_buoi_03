import { Request, Response } from 'express';
import User from '../models/User';
import {
  createNewUser,
  getAllUser,
  getUserInfoById,
  updateUser,
  deleteUserById,
  CreateUserInput,
  UpdateUserInput,
} from '../services/CRUDService';

export const getHomePage = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await User.find({}).exec();
    res.render('homepage.ejs', {
      data: JSON.stringify(data),
    });
  } catch (error) {
    console.error('Lỗi khi tải trang chủ:', error);
    res.status(500).send('Đã xảy ra lỗi khi tải trang chủ');
  }
};

export const getAboutPage = (req: Request, res: Response): void => {
  res.render('test/about.ejs');
};

export const getCRUD = (req: Request, res: Response): void => {
  res.render('crud.ejs', { formData: null, errorMessage: null });
};

export const getFindAllCrud = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await getAllUser();
    res.render('users/findAllUser.ejs', {
      datalist: data,
    });
  } catch (error) {
    console.error('Lỗi khi lấy danh sách người dùng:', error);
    res.status(500).send('Không thể lấy danh sách người dùng');
  }
};

export const postCRUD = async (req: Request, res: Response): Promise<void> => {
  try {
    const payload = req.body as CreateUserInput;
    const message = await createNewUser(payload);
    console.log(message);
    const users = await getAllUser();
    res.render('users/findAllUser.ejs', {
      datalist: users,
      successMessage: 'Tạo người dùng thành công!'
    });
  } catch (error) {
    console.error('Lỗi khi tạo người dùng:', error);
    const payload = req.body as CreateUserInput;
    res.status(400).render('crud.ejs', {
      errorMessage: `Không thể tạo người dùng: ${(error as Error).message}`,
      formData: payload,
    });
  }
};

export const getEditCRUD = async (req: Request, res: Response): Promise<void> => {
  const userId = req.query.id as string | undefined;

  if (!userId) {
    res.status(400).send('Không lấy được id');
    return;
  }

  try {
    const userData = await getUserInfoById(userId);

    if (!userData) {
      res.status(404).send('Không tìm thấy người dùng');
      return;
    }

    res.render('users/updateUser.ejs', {
      data: userData,
    });
  } catch (error) {
    console.error('Lỗi khi lấy thông tin người dùng:', error);
    res.status(500).send('Không thể lấy thông tin người dùng');
  }
};

export const putCRUD = async (req: Request, res: Response): Promise<void> => {
  try {
    const payload = req.body as UpdateUserInput;
    const updatedUsers = await updateUser(payload);

    res.render('users/findAllUser.ejs', {
      datalist: updatedUsers || [],
    });
  } catch (error) {
    console.error('Lỗi khi cập nhật người dùng:', error);
    res.status(500).send('Không thể cập nhật người dùng');
  }
};

export const deleteCRUD = async (req: Request, res: Response): Promise<void> => {
  const id = req.query.id as string | undefined;

  if (!id) {
    res.status(400).json({ success: false, message: 'Không tìm thấy người dùng' });
    return;
  }

  try {
    await deleteUserById(id);
    res.json({ success: true, message: 'Xóa người dùng thành công!' });
  } catch (error) {
    console.error('Lỗi khi xóa người dùng:', error);
    res.status(500).json({ success: false, message: 'Không thể xóa người dùng' });
  }
};
