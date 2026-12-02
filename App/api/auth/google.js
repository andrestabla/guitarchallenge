// POST /api/auth/google  { credential } → { usuario: { id, nombre, email, foto } } y cookie de sesión.
// La primera vez que alguien entra con Google se le crea la cuenta.
import { crearManejadorGoogle } from '../_lib/google.js';

export default crearManejadorGoogle();
