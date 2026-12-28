"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

import { getAuth } from "@/lib/auth";
import { getDb } from "@/db";
import { entradasColeccion } from "@/db/coleccion";
import { juegosPlataformas } from "@/db/catalogo";

type ResultadoColeccion = {
  exito: boolean;
  mensaje: string;
};

export async function anadirColeccion(
  _estadoAnterior: ResultadoColeccion,
  datos: FormData,
): Promise<ResultadoColeccion> {
  try {
    const auth = await getAuth();

    const sesion = await auth.api.getSession({
      headers: await headers(),
    });

    if (!sesion) {
      return {
        exito: false,
        mensaje: "Debes iniciar sesión para añadir juegos.",
      };
    }

    const juegoPlataformaId = datos.get("juegoPlataformaId");
    const estado = datos.get("estado");

    if (
      typeof juegoPlataformaId !== "string" ||
      juegoPlataformaId.trim().length === 0 ||
      juegoPlataformaId.length > 200
    ) {
      return {
        exito: false,
        mensaje: "Selecciona una plataforma válida.",
      };
    }

    if (
      estado !== "pendiente" &&
      estado !== "jugando" &&
      estado !== "terminado" &&
      estado !== "abandonado"
    ) {
      return {
        exito: false,
        mensaje: "Selecciona un estado válido.",
      };
    }

    const db = await getDb();

    const opciones = await db
      .select({ id: juegosPlataformas.id })
      .from(juegosPlataformas)
      .where(eq(juegosPlataformas.id, juegoPlataformaId))
      .limit(1);

    if (opciones.length === 0) {
      return {
        exito: false,
        mensaje: "Esa combinación de juego y plataforma no existe.",
      };
    }

    const insertadas = await db
      .insert(entradasColeccion)
      .values({
        id: crypto.randomUUID(),
        userId: sesion.user.id,
        juegoPlataformaId,
        estado,
      })
      .onConflictDoNothing({
        target: [
          entradasColeccion.userId,
          entradasColeccion.juegoPlataformaId,
        ],
      })
      .returning({ id: entradasColeccion.id });

    if (insertadas.length === 0) {
      return {
        exito: false,
        mensaje: "Ya tienes este juego en esa plataforma en tu colección.",
      };
    }

    revalidatePath("/coleccion");

    return {
      exito: true,
      mensaje: "Juego añadido a tu colección.",
    };
  } catch {
    return {
      exito: false,
      mensaje: "No se ha podido añadir el juego. Inténtalo de nuevo.",
    };
  }
}