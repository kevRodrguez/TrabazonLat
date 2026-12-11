import type { ReactNode } from "react";

/**
 * HUECO para el detalle de un tramo (debajo de "Reportes vigentes").
 * La sesión "patterns" pone aquí su componente de patrones por hora, p. ej.:
 *   return <HourlyPattern segmentId={segmentId} />;
 * Es el único archivo que necesita tocar para insertarlo en el tablero.
 */
export function SegmentExtra({ segmentId }: { segmentId: string }): ReactNode {
  void segmentId;
  return null;
}
