// Servicio de autenticación
export async function loginServicio(email, contraseña) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulamos login correcto SOLO si coincide
        if (email === "test@test.com" && contraseña === "123456") {
          resolve({
            token: "TOKEN_DE_EJEMPLO_123",
            usuario: {
              nombre: "Usuario de Prueba",
              email: "test@test.com",
            },
          });
        } else {
          reject(new Error("Credenciales incorrectas"));
        }
      }, 900); // simulación de delay de API
    });
  }
  