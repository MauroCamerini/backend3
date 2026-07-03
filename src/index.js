import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT || 3000;

function main() {
    app.listen(PORT, () => {console.log("Server running :)")});
}

main()
