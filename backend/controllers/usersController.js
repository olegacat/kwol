import * as userService from '../services/userService.js';

export async function list(_req, res) {
  try {
    const users = await userService.findAll();
    return res.json({ ok: true, users });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      ok: false,
      errors: ['Ошибка при загрузке списка.'],
    });
  }
}

export async function remove(req, res) {
  const { id } = req.params;
  try {
    await userService.deleteById(id);
    return res.status(204).send();
  } catch (err) {
    if (err.code === 'P2025') {
      return res.status(404).json({
        ok: false,
        errors: ['Пользователь не найден.'],
      });
    }
    console.error(err);
    return res.status(500).json({
      ok: false,
      errors: ['Ошибка при удалении.'],
    });
  }
}
