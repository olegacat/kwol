import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteUserApi, listUsersApi, type UserListItem } from '@/shared/api/kwolApi';
import { clearAuth, getAuth } from '@/shared/lib/authStorage';
import './DashboardPage.css';

export function DashboardPage() {
  const navigate = useNavigate();
  const auth = getAuth();
  const myId = auth?.user.id ?? null;
  const [users, setUsers] = useState<UserListItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const visibleUsers = useMemo(() => users.filter((u) => u.id !== myId), [users, myId]);

  useEffect(() => {
    if (!auth) {
      navigate('/login');
      return;
    }

    (async () => {
      try {
        const list = await listUsersApi();
        setUsers(list);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Ошибка загрузки пользователей');
      }
    })();
  }, [auth, navigate]);

  async function onDelete(id: string) {
    try {
      await deleteUserApi(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка удаления');
    }
  }

  function onLogout() {
    clearAuth();
    navigate('/login');
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <h1 className="dashboard-card__title">Удаление пользователей</h1>

        <div className="dashboard-card__list">
          {visibleUsers.map((u) => (
            <div key={u.id} className="dashboard-card__row">
              <div className="dashboard-card__row-main">
                <div className="dashboard-card__name">{u.name}</div>
                <div className="dashboard-card__email">{u.email}</div>
              </div>
              <button
                type="button"
                className="dashboard-card__delete"
                onClick={() => onDelete(u.id)}
                aria-label={`Удалить ${u.email}`}
                title="Удалить"
              >
                <img src="/trash.svg" alt="" aria-hidden />
              </button>
            </div>
          ))}
        </div>

        <button type="button" className="dashboard-card__logout" onClick={onLogout} title="Выйти">
          выйти
        </button>

        {error ? <div className="dashboard-card__error">{error}</div> : null}
      </div>
    </div>
  );
}

