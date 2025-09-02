import 'dotenv/config';
import app from './app';
import DataSource from './ormconfig';

const PORT = parseInt(process.env.PORT || '3000', 10);

async function startServer() {
    try {
        await DataSource.initialize();
        app.listen(PORT, () => {
            console.log(`Сервис запущен на http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Ошибка при подключении к БД:', err);
        process.exit(1);
    }
}

startServer();