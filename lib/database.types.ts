// Generado desde Supabase (proyecto Trabazon). Regenerar tras cada migración:
// MCP generate_typescript_types o `supabase gen types typescript --project-id dnptpsvjntgabgteruuc`
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type ReportType = Database["public"]["Enums"]["report_type"];
type SegmentStatus = Database["public"]["Enums"]["segment_status"];
type Confidence = Database["public"]["Enums"]["confidence_level"];
export type AlertChannel = "email" | "push" | "both";
export type RoadRequestKind = "ciudad" | "carretera" | "tramo";
export type RoadRequestStatus = "abierta" | "en_evaluacion" | "planificada" | "implementada" | "descartada";

export type Database = {
  __InternalSupabase: { PostgrestVersion: "17.1" };
  public: {
    Tables: {
      alert_deliveries: {
        Row: { id: string; segment_id: string; sent_at: string; status: SegmentStatus; subscription_id: string };
        Insert: { id?: string; segment_id: string; sent_at?: string; status: SegmentStatus; subscription_id: string };
        Update: { id?: string; segment_id?: string; sent_at?: string; status?: SegmentStatus; subscription_id?: string };
        Relationships: [
          { foreignKeyName: "alert_deliveries_segment_id_fkey"; columns: ["segment_id"]; isOneToOne: false; referencedRelation: "segments"; referencedColumns: ["id"] },
          { foreignKeyName: "alert_deliveries_subscription_id_fkey"; columns: ["subscription_id"]; isOneToOne: false; referencedRelation: "alert_subscriptions"; referencedColumns: ["id"] },
        ];
      };
      alert_subscriptions: {
        Row: { active: boolean; channel: AlertChannel; corridor_id: string; created_at: string; days_of_week: number[]; email: string | null; end_time: string; id: string; segment_ids: string[] | null; start_time: string; types: ReportType[]; user_id: string };
        Insert: { active?: boolean; channel?: AlertChannel; corridor_id: string; created_at?: string; days_of_week?: number[]; email?: string | null; end_time?: string; id?: string; segment_ids?: string[] | null; start_time?: string; types?: ReportType[]; user_id?: string };
        Update: { active?: boolean; channel?: AlertChannel; corridor_id?: string; created_at?: string; days_of_week?: number[]; email?: string | null; end_time?: string; id?: string; segment_ids?: string[] | null; start_time?: string; types?: ReportType[]; user_id?: string };
        Relationships: [
          { foreignKeyName: "alert_subscriptions_corridor_id_fkey"; columns: ["corridor_id"]; isOneToOne: false; referencedRelation: "corridors"; referencedColumns: ["id"] },
        ];
      };
      push_subscriptions: {
        Row: { auth: string; created_at: string; endpoint: string; id: string; p256dh: string; user_agent: string | null; user_id: string };
        Insert: { auth: string; created_at?: string; endpoint: string; id?: string; p256dh: string; user_agent?: string | null; user_id?: string };
        Update: { auth?: string; created_at?: string; endpoint?: string; id?: string; p256dh?: string; user_agent?: string | null; user_id?: string };
        Relationships: [];
      };
      corridors: {
        Row: { description: string | null; id: string; is_active: boolean; is_sample: boolean; name: string; region_id: string; slug: string };
        Insert: { description?: string | null; id?: string; is_active?: boolean; is_sample?: boolean; name: string; region_id: string; slug: string };
        Update: { description?: string | null; id?: string; is_active?: boolean; is_sample?: boolean; name?: string; region_id?: string; slug?: string };
        Relationships: [
          { foreignKeyName: "corridors_region_id_fkey"; columns: ["region_id"]; isOneToOne: false; referencedRelation: "regions"; referencedColumns: ["id"] },
        ];
      };
      favorite_segments: {
        Row: { created_at: string; position: number; segment_id: string; user_id: string };
        Insert: { created_at?: string; position?: number; segment_id: string; user_id?: string };
        Update: { created_at?: string; position?: number; segment_id?: string; user_id?: string };
        Relationships: [
          { foreignKeyName: "favorite_segments_segment_id_fkey"; columns: ["segment_id"]; isOneToOne: false; referencedRelation: "segments"; referencedColumns: ["id"] },
        ];
      };
      regions: {
        Row: { country: string; id: string; name: string; timezone: string };
        Insert: { country: string; id?: string; name: string; timezone?: string };
        Update: { country?: string; id?: string; name?: string; timezone?: string };
        Relationships: [];
      };
      road_requests: {
        Row: {
          corridor_id: string | null; country: string; city: string; created_at: string; created_by: string | null; description: string | null;
          id: string; kind: RoadRequestKind; road_name: string | null; status: RoadRequestStatus; vote_count: number;
        };
        Insert: {
          corridor_id?: string | null; country: string; city: string; created_at?: string; created_by?: string | null; description?: string | null;
          id?: string; kind: RoadRequestKind; road_name?: string | null; status?: RoadRequestStatus; vote_count?: number;
        };
        Update: {
          corridor_id?: string | null; country?: string; city?: string; created_at?: string; created_by?: string | null; description?: string | null;
          id?: string; kind?: RoadRequestKind; road_name?: string | null; status?: RoadRequestStatus; vote_count?: number;
        };
        Relationships: [
          { foreignKeyName: "road_requests_corridor_id_fkey"; columns: ["corridor_id"]; isOneToOne: false; referencedRelation: "corridors"; referencedColumns: ["id"] },
        ];
      };
      road_request_votes: {
        Row: { created_at: string; request_id: string; user_id: string };
        Insert: { created_at?: string; request_id: string; user_id?: string };
        Update: { created_at?: string; request_id?: string; user_id?: string };
        Relationships: [
          { foreignKeyName: "road_request_votes_request_id_fkey"; columns: ["request_id"]; isOneToOne: false; referencedRelation: "road_requests"; referencedColumns: ["id"] },
        ];
      };
      report_votes: {
        Row: { created_at: string; report_id: string; still_there: boolean; user_id: string };
        Insert: { created_at?: string; report_id: string; still_there: boolean; user_id?: string };
        Update: { created_at?: string; report_id?: string; still_there?: boolean; user_id?: string };
        Relationships: [
          { foreignKeyName: "report_votes_report_id_fkey"; columns: ["report_id"]; isOneToOne: false; referencedRelation: "reports"; referencedColumns: ["id"] },
        ];
      };
      reports: {
        Row: { created_at: string; distance_m: number | null; expires_at: string; id: string; lat: number | null; lng: number | null; note: string | null; on_site: boolean | null; photo_path: string | null; segment_id: string; type: ReportType; user_id: string };
        Insert: { created_at?: string; distance_m?: number | null; expires_at?: string; id?: string; lat?: number | null; lng?: number | null; note?: string | null; on_site?: boolean | null; photo_path?: string | null; segment_id: string; type: ReportType; user_id?: string };
        Update: { created_at?: string; distance_m?: number | null; expires_at?: string; id?: string; lat?: number | null; lng?: number | null; note?: string | null; on_site?: boolean | null; photo_path?: string | null; segment_id?: string; type?: ReportType; user_id?: string };
        Relationships: [
          { foreignKeyName: "reports_segment_id_fkey"; columns: ["segment_id"]; isOneToOne: false; referencedRelation: "segments"; referencedColumns: ["id"] },
        ];
      };
      profiles: {
        Row: { avatar_id: number; created_at: string; first_name: string; home_corridor_id: string | null; last_name: string; show_in_ranking: boolean; terms_accepted_at: string; user_id: string; username: string };
        Insert: { avatar_id?: number; created_at?: string; first_name: string; home_corridor_id?: string | null; last_name: string; show_in_ranking?: boolean; terms_accepted_at?: string; user_id?: string; username: string };
        Update: { avatar_id?: number; created_at?: string; first_name?: string; home_corridor_id?: string | null; last_name?: string; show_in_ranking?: boolean; terms_accepted_at?: string; user_id?: string; username?: string };
        Relationships: [];
      };
      points_ledger: {
        Row: { amount: number; created_at: string; id: number; reason: string; report_id: string | null; segment_id: string; user_id: string };
        Insert: never;
        Update: never;
        Relationships: [];
      };
      segment_state: {
        Row: { confidence: Confidence; report_count: number; segment_id: string; status: SegmentStatus; top_type: ReportType | null; updated_at: string };
        Insert: { confidence?: Confidence; report_count?: number; segment_id: string; status?: SegmentStatus; top_type?: ReportType | null; updated_at?: string };
        Update: { confidence?: Confidence; report_count?: number; segment_id?: string; status?: SegmentStatus; top_type?: ReportType | null; updated_at?: string };
        Relationships: [
          { foreignKeyName: "segment_state_segment_id_fkey"; columns: ["segment_id"]; isOneToOne: true; referencedRelation: "segments"; referencedColumns: ["id"] },
        ];
      };
      segments: {
        Row: { corridor_id: string; geom: unknown; id: string; landmark: string | null; name: string; path: Json; position: number };
        Insert: { corridor_id: string; geom?: unknown; id?: string; landmark?: string | null; name: string; path?: Json; position: number };
        Update: { corridor_id?: string; geom?: unknown; id?: string; landmark?: string | null; name?: string; path?: Json; position?: number };
        Relationships: [
          { foreignKeyName: "segments_corridor_id_fkey"; columns: ["corridor_id"]; isOneToOne: false; referencedRelation: "corridors"; referencedColumns: ["id"] },
        ];
      };
    };
    Views: {
      road_requests_ranked: {
        Row: {
          city: string; corridor_id: string | null; corridor_name: string | null; country: string; created_at: string; description: string | null;
          id: string; kind: RoadRequestKind; mine: boolean; road_name: string | null; status: RoadRequestStatus; vote_count: number; voted_by_me: boolean;
        };
        Relationships: [];
      };
      public_profiles: { Row: { avatar_id: number; username: string }; Relationships: [] };
      segment_leaderboard_weekly: { Row: { avatar_id: number; points: number; rank: number; segment_id: string; username: string }; Relationships: [] };
    };
    Functions: {
      my_balance: { Args: Record<string, never>; Returns: number };
      my_rank: { Args: { p_segment_id: string }; Returns: { confirmed_reports: number; points: number; rank: number | null }[] };
      username_available: { Args: { p_username: string }; Returns: string };
      corridor_geojson: { Args: { p_slug: string }; Returns: Json };
      nearest_segment: {
        Args: { p_corridor_id?: string; p_lat: number; p_lng: number };
        Returns: { distance_m: number; on_site: boolean; segment_id: string }[];
      };
      report_severity: { Args: { t: ReportType }; Returns: number };
      status_for_type: { Args: { t: ReportType }; Returns: SegmentStatus };
      status_rank: { Args: { s: SegmentStatus }; Returns: number };
    };
    Enums: {
      confidence_level: "reportado" | "confirmado";
      report_type: "accidente" | "trafico" | "deslave" | "obra" | "cierre" | "despejado";
      segment_status: "fluido" | "lento" | "detenido" | "cerrado" | "sin_datos";
    };
    CompositeTypes: { [_ in never]: never };
  };
};

type PublicSchema = Database["public"];
export type Tables<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Row"];
export type TablesInsert<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Insert"];
export type Enums<T extends keyof PublicSchema["Enums"]> = PublicSchema["Enums"][T];

export const Constants = {
  public: {
    Enums: {
      confidence_level: ["reportado", "confirmado"],
      report_type: ["accidente", "trafico", "deslave", "obra", "cierre", "despejado"],
      segment_status: ["fluido", "lento", "detenido", "cerrado", "sin_datos"],
    },
  },
} as const;
