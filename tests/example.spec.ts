import { test, expect } from '@playwright/test';

test.describe('OrangeHRM Login', () => {
  // Tự động chạy trước MỖI bài test bên trong nhóm này -> không cần lặp lại page.goto!
  test.beforeEach(async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  });

  test('Đăng nhập thành công và đăng xuất', async ({ page }) => {
    await page.getByRole('textbox', { name: 'username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'password' }).fill('admin123');
    await page.getByRole('button', { name: 'login' }).click();

    // Kiểm tra đã chuyển sang trang Dashboard
    await expect(page).toHaveURL(/dashboard/);

    // Tìm cụm user trên banner dựa vào ảnh "profile picture" (không phụ thuộc tên user)
    const userDropdown = page
      .getByRole('banner')
      .getByRole('listitem')
      .filter({ has: page.getByRole('img', { name: 'profile picture' }) });

    await expect(userDropdown).toBeVisible();
    await expect(userDropdown).not.toBeEmpty();

    const tenUser = await userDropdown.innerText();
    console.log('User đang đăng nhập là:', tenUser);

    // Chụp ảnh toàn bộ trang Dashboard lưu vào thư mục screenshots/
    await page.screenshot({ path: 'screenshots/dashboard.png', fullPage: true });
    // Thực hiện Đăng xuất (Logout)
    await userDropdown.click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();

    // Kiểm tra đã quay lại trang Login
    await expect(page).toHaveURL(/auth\/login/);
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible();
  });

  test('Đăng nhập thất bại khi sai mật khẩu', async ({ page }) => {
    await page.getByRole('textbox', { name: 'username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'password' }).fill('saipass');
    await page.getByRole('button', { name: 'login' }).click();

    await expect(page.getByRole('alert')).toContainText('Invalid credentials');
    await expect(page).toHaveURL(/auth\/login/);

    // Chụp riêng phần tử hộp báo lỗi alert
    await page.getByRole('alert').screenshot({ path: 'screenshots/login-error.png' });
  });
});
