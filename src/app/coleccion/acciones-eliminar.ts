"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";

import { getAuth } from "@/lib/auth";
import { getDb } from "@/db";
import { entradasColeccion } from "@/db/coleccion";

type ResultadoEliminar = {
  exito: boolean;
  mensaje: string;
};

export async function eliminarEntrada(
  _estadoAnterior: ResultadoEliminar,
  datos: FormData,
): Promise<ResultadoEliminar> {
  try {
    const auth = await getAuth();

    const sesion = await auth.api.getSession({
      headers: await headers(),
    });

    if (!sesion) {
      return {
        exito: false,
        mensaje: "Debes iniciar sesión para eliminar una entrada.",
      };
    }

    const entradaId = datos.get("entradaId");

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

    const db = await getDb();

    const eliminadas = await db
      .delete(entradasColeccion)
      .where(
        and(
          eq(entradasColeccion.id, entradaId),
          eq(entradasColeccion.userId, sesion.user.id),
        ),
      )
      .returning({ id: entradasColeccion.id });

    if (eliminadas.length === 0) {
      return {
        exito: false,
        mensaje: "No se puede eliminar esa entrada de la colección.",
      };
    }

    revalidatePath("/coleccion");

    return {
      exito: true,
      mensaje: "Entrada eliminada de tu colección.",
    };
  } catch {
    return {
      exito: false,
      mensaje: "No se ha podido eliminar la entrada. Inténtalo de nuevo.",
    };
  }
}