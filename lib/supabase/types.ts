export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      boxes: {
        Row: {
          clip_number: number | null
          created_at: string
          error: string | null
          filename: string | null
          frame_idx: number | null
          id: number
          players_json: Json | null
          project_id: string
          selected_box: string | null
          status: string | null
        }
        Insert: {
          clip_number?: number | null
          created_at?: string
          error?: string | null
          filename?: string | null
          frame_idx?: number | null
          id?: number
          players_json?: Json | null
          project_id: string
          selected_box?: string | null
          status?: string | null
        }
        Update: {
          clip_number?: number | null
          created_at?: string
          error?: string | null
          filename?: string | null
          frame_idx?: number | null
          id?: number
          players_json?: Json | null
          project_id?: string
          selected_box?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "boxes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      clip_selections: {
        Row: {
          appears: boolean
          clip_id: string
          id: string
          selected_track_id: string | null
        }
        Insert: {
          appears?: boolean
          clip_id: string
          id?: string
          selected_track_id?: string | null
        }
        Update: {
          appears?: boolean
          clip_id?: string
          id?: string
          selected_track_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clip_selections_clip_id_fkey"
            columns: ["clip_id"]
            isOneToOne: true
            referencedRelation: "clips"
            referencedColumns: ["id"]
          },
        ]
      }
      clip_tracks: {
        Row: {
          bbox_json: Json | null
          clip_id: string
          id: string
          repr_time_sec: number | null
          thumbnail_url: string | null
          track_id: string
        }
        Insert: {
          bbox_json?: Json | null
          clip_id: string
          id?: string
          repr_time_sec?: number | null
          thumbnail_url?: string | null
          track_id: string
        }
        Update: {
          bbox_json?: Json | null
          clip_id?: string
          id?: string
          repr_time_sec?: number | null
          thumbnail_url?: string | null
          track_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "clip_tracks_clip_id_fkey"
            columns: ["clip_id"]
            isOneToOne: false
            referencedRelation: "clips"
            referencedColumns: ["id"]
          },
        ]
      }
      clips: {
        Row: {
          clip_order: number | null
          created_at: string
          duration_sec: number | null
          frame_rate: number | null
          height: number | null
          id: string
          original_url: string
          project_id: string
          width: number | null
        }
        Insert: {
          clip_order?: number | null
          created_at?: string
          duration_sec?: number | null
          frame_rate?: number | null
          height?: number | null
          id?: string
          original_url: string
          project_id: string
          width?: number | null
        }
        Update: {
          clip_order?: number | null
          created_at?: string
          duration_sec?: number | null
          frame_rate?: number | null
          height?: number | null
          id?: string
          original_url?: string
          project_id?: string
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "clips_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      jobs: {
        Row: {
          created_at: string
          error_message: string | null
          finished_at: string | null
          id: string
          payload: Json | null
          project_id: string
          result_url: string | null
          started_at: string | null
          status: Database["public"]["Enums"]["job_status"]
          type: Database["public"]["Enums"]["job_type"]
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          finished_at?: string | null
          id?: string
          payload?: Json | null
          project_id: string
          result_url?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["job_status"]
          type: Database["public"]["Enums"]["job_type"]
        }
        Update: {
          created_at?: string
          error_message?: string | null
          finished_at?: string | null
          id?: string
          payload?: Json | null
          project_id?: string
          result_url?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["job_status"]
          type?: Database["public"]["Enums"]["job_type"]
        }
        Relationships: [
          {
            foreignKeyName: "jobs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          clip_order_saved: boolean | null
          created_at: string
          credits_used: number | null
          download_url: string | null
          expires_at: string | null
          id: string
          intro_image_url: string | null
          instagram_consent: boolean | null
          instagram_posted: boolean | null
          is_free_trial: boolean | null
          music_track_id: string | null
          outro_image_url: string | null
          status: Database["public"]["Enums"]["project_status"]
          tiktok_posted: boolean | null
          title: string
          updated_at: string
          user_id: string
          user_instagram_handle: string | null
          user_tiktok_handle: string | null
          video_generated_at: string | null
          video_type: string | null
          youtube_url: string | null
          youtube_video_id: string | null
        }
        Insert: {
          clip_order_saved?: boolean | null
          created_at?: string
          credits_used?: number | null
          download_url?: string | null
          expires_at?: string | null
          id?: string
          intro_image_url?: string | null
          instagram_consent?: boolean | null
          instagram_posted?: boolean | null
          is_free_trial?: boolean | null
          music_track_id?: string | null
          outro_image_url?: string | null
          status?: Database["public"]["Enums"]["project_status"]
          tiktok_posted?: boolean | null
          title: string
          updated_at?: string
          user_id: string
          user_instagram_handle?: string | null
          user_tiktok_handle?: string | null
          video_generated_at?: string | null
          video_type?: string | null
          youtube_url?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          clip_order_saved?: boolean | null
          created_at?: string
          credits_used?: number | null
          download_url?: string | null
          expires_at?: string | null
          id?: string
          intro_image_url?: string | null
          instagram_consent?: boolean | null
          instagram_posted?: boolean | null
          is_free_trial?: boolean | null
          music_track_id?: string | null
          outro_image_url?: string | null
          status?: Database["public"]["Enums"]["project_status"]
          tiktok_posted?: boolean | null
          title?: string
          updated_at?: string
          user_id?: string
          user_instagram_handle?: string | null
          user_tiktok_handle?: string | null
          video_generated_at?: string | null
          video_type?: string | null
          youtube_url?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      user_credits: {
        Row: {
          balance: number
          created_at: string
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          balance?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          act_score: number | null
          age_group: string | null
          birthday: string | null
          created_at: string
          current_team: string | null
          education_level: string | null
          eligibility_years: number | null
          free_trial_used: boolean | null
          full_name: string | null
          gpa: number | null
          graduation_year: number | null
          height_feet: number | null
          height_inches: number | null
          id: string
          league: string | null
          nationalities: string[] | null
          phone_number: string | null
          positions: string[] | null
          preferred_foot: string | null
          profile_type: string | null
          sat_score: number | null
          survey_completed: boolean | null
          theme: string | null
          updated_at: string
          user_id: string
          weight_lbs: number | null
          weighted_gpa: number | null
        }
        Insert: {
          act_score?: number | null
          age_group?: string | null
          birthday?: string | null
          created_at?: string
          current_team?: string | null
          education_level?: string | null
          eligibility_years?: number | null
          free_trial_used?: boolean | null
          full_name?: string | null
          gpa?: number | null
          graduation_year?: number | null
          height_feet?: number | null
          height_inches?: number | null
          id?: string
          league?: string | null
          nationalities?: string[] | null
          phone_number?: string | null
          positions?: string[] | null
          preferred_foot?: string | null
          profile_type?: string | null
          sat_score?: number | null
          survey_completed?: boolean | null
          theme?: string | null
          updated_at?: string
          user_id: string
          weight_lbs?: number | null
          weighted_gpa?: number | null
        }
        Update: {
          act_score?: number | null
          age_group?: string | null
          birthday?: string | null
          created_at?: string
          current_team?: string | null
          education_level?: string | null
          eligibility_years?: number | null
          free_trial_used?: boolean | null
          full_name?: string | null
          gpa?: number | null
          graduation_year?: number | null
          height_feet?: number | null
          height_inches?: number | null
          id?: string
          league?: string | null
          nationalities?: string[] | null
          phone_number?: string | null
          positions?: string[] | null
          preferred_foot?: string | null
          profile_type?: string | null
          sat_score?: number | null
          survey_completed?: boolean | null
          theme?: string | null
          updated_at?: string
          user_id?: string
          weight_lbs?: number | null
          weighted_gpa?: number | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      decrement_user_credits: {
        Args: { p_amount?: number; p_user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_user_credits: {
        Args: { p_amount?: number; p_user_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      job_status: "pending" | "running" | "complete" | "failed"
      job_type: "cv_preprocess" | "render_highlight"
      project_status:
        | "uploading"
        | "labeling"
        | "ready_for_payment"
        | "paid"
        | "processing"
        | "generating"
        | "downloadable"
        | "complete"
        | "error"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      job_status: ["pending", "running", "complete", "failed"],
      job_type: ["cv_preprocess", "render_highlight"],
      project_status: [
        "uploading",
        "labeling",
        "ready_for_payment",
        "paid",
        "processing",
        "generating",
        "downloadable",
        "complete",
        "error",
      ],
    },
  },
} as const
