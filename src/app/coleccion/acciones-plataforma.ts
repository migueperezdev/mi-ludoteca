"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { and, eq, ne } from "drizzle-orm";

import { getAuth } from "@/lib/auth";
import { getDb } from "@/db";
import { entradasColeccion } from "@/db/coleccion";
import { juegosPlataformas } from "@/db/catalogo";

type ResultadoPlataforma = {
  exito: boolean;
  mensaje: string;
};

export async function cambiarPlataforma(
  _estadoAnterior: ResultadoPlataforma,
  datos: FormData,
): Promise<ResultadoPlataforma> {
  try {
    const auth = await getAuth();

    const sesion = await auth.api.getSession({
      headers: await headers(),
    });

    if (!sesion) {
      return {
        exito: false,
        mensaje: "Debes iniciar sesión para cambiar la plataforma.",
      };
    }

    const entradaId = datos.get("entradaId");
    const juegoPlataformaId = datos.get("juegoPlataformaId");

    if (
      typeof entradaId !== "string" ||
      entradaId.trim().length === 0 ||
      entradaId.length > 200 ||
      typeof juegoPlataformaId !== "string" ||
      juegoPlataformaId.trim().length === 0 ||
      juegoPlataformaId.length > 200
    ) {
      return {
        exito: false,
        mensaje: "Selecciona una entrada y una plataforma válidas.",
      };
    }

    const db = await getDb();

    const entradas = await db
      .select({
        id: entradasColeccion.id,
        juegoId: juegosPlataformas.juegoId,
      })
      .from(entradasColeccion)
      .innerJoin(
        juegosPlataformas,
        eq(entradasColeccion.juegoPlataformaId, juegosPlataformas.id),
      )
      .where(
        and(
          eq(entradasColeccion.id, entradaId),
          eq(entradasColeccion.userId, sesion.user.id),
        ),
      )
      .limit(1);

    if (entradas.length === 0) {
      return {
        exito: false,
        mensaje: "No se puede modificar esa entrada de la colección.",
      };
    }

    const opciones = await db
      .select({ id: juegosPlataformas.id })
      .from(juegosPlataformas)
      .where(
        and(
          eq(juegosPlataformas.id, juegoPlataformaId),
          eq(juegosPlataformas.juegoId, entradas[0].juegoId),
        ),
      )
      .limit(1);

    if (opciones.length === 0) {
      return {
        exito: false,
        mensaje: "Esa plataforma no está disponible para este juego.",
      };
    }

    const duplicadas = await db
      .select({ id: entradasColeccion.id })
      .from(entradasColeccion)
      .where(
        and(
          eq(entradasColeccion.userId, sesion.user.id),
          eq(entradasColeccion.juegoPlataformaId, juegoPlataformaId),
          ne(entradasColeccion.id, entradaId),
        ),
      )
      .limit(1);

    if (duplicadas.length > 0) {
      return {
        exito: false,
        mensaje: "Ya tienes este juego en esa plataforma en tu colección.",
      };
    }

    const actualizadas = await db
      .update(entradasColeccion)
      .set({
        juegoPlataformaId,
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
      mensaje: "Plataforma actualizada correctamente.",
    };
  } catch {
    return {
      exito: false,
      mensaje: "No se ha podido cambiar la plataforma. Inténtalo de nuevo.",
    };
  }
}