"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";

import { getAuth } from "@/lib/auth";
import { getDb } from "@/db";
import { entradasColeccion } from "@/db/coleccion";

type ResultadoEstado = {
  exito: boolean;
  mensaje: string;
};

export async function cambiarEstado(
  _estadoAnterior: ResultadoEstado,
  datos: FormData,
): Promise<ResultadoEstado> {
  try {
    const auth = await getAuth();

    const sesion = await auth.api.getSession({
      headers: await headers(),
    });

    if (!sesion) {
      return {
        exito: false,
        mensaje: "Debes iniciar sesión para cambiar el estado.",
      };
    }

    const entradaId = datos.get("entradaId");
    const estado = datos.get("estado");

    if (
      typeof entradaId !== "string" ||
      entradaId.trim().length === 0 ||
      entradaId.length > 200
    ) {
      return {
        exito: false,
        mensaje: "La entrada seleccionada no es válida.",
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

    const actualizadas = await db
      .update(entradasColeccion)
      .set({
        estado,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(entradasColeccion.id, entradaId),
          eq(entradasColeccion.userId, sesion.user.id),
        ),
      )
      .returning({ id: entradasColeccion.id });

    if (actualizadas.length === 0) {
      return {
        exito: false,
        mensaje: "No se puede modificar esa entrada de la colección.",
      };
    }

    revalidatePath("/coleccion");

    return {
      exito: true,
      mensaje: "Estado actualizado correctamente.",
    };
  } catch {
    return {
      exito: false,
      mensaje: "No se ha podido actualizar el estado. Inténtalo de nuevo.",
    };
  }
}