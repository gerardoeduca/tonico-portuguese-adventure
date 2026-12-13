export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      announcements: {
        Row: {
          author_id: string
          body: string
          created_at: string
          group_id: string
          id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body?: string
          created_at?: string
          group_id: string
          id?: string
          title: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          group_id?: string
          id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcements_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      areas: {
        Row: {
          active: boolean
          description: string
          id: string
          name: string
          slug: string
          sort: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          description?: string
          id?: string
          name: string
          slug: string
          sort?: number
        }
        Update: {
          active?: boolean
          description?: string
          id?: string
          name?: string
          slug?: string
          sort?: number
        }
        Relationships: []
      }
      attendance: {
        Row: {
          group_id: string
          status: string
          student_id: string
          week: number
        }
        ComputedFields: never
        Insert: {
          group_id: string
          status: string
          student_id: string
          week: number
        }
        Update: {
          group_id?: string
          status?: string
          student_id?: string
          week?: number
        }
        Relationships: [
          {
            foreignKeyName: "attendance_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_submissions: {
        Row: {
          audience: string
          created_at: string
          email: string
          id: string
          message: string
          name: string
        }
        ComputedFields: never
        Insert: {
          audience: string
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
        }
        Update: {
          audience?: string
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
        }
        Relationships: []
      }
      course_interest_responses: {
        Row: {
          audience: string
          country: string
          created_at: string
          days: string[]
          id: string
          time_windows: string[]
        }
        ComputedFields: never
        Insert: {
          audience: string
          country: string
          created_at?: string
          days: string[]
          id?: string
          time_windows: string[]
        }
        Update: {
          audience?: string
          country?: string
          created_at?: string
          days?: string[]
          id?: string
          time_windows?: string[]
        }
        Relationships: []
      }
      course_launch_offer: {
        Row: {
          early_cop: number
          early_crc: number
          early_end: string
          early_start: string
          google_forms_url: string
          id: string
          regular_cop: number
          regular_crc: number
          regular_start: string
        }
        ComputedFields: never
        Insert: {
          early_cop?: number
          early_crc?: number
          early_end?: string
          early_start?: string
          google_forms_url?: string
          id: string
          regular_cop?: number
          regular_crc?: number
          regular_start?: string
        }
        Update: {
          early_cop?: number
          early_crc?: number
          early_end?: string
          early_start?: string
          google_forms_url?: string
          id?: string
          regular_cop?: number
          regular_crc?: number
          regular_start?: string
        }
        Relationships: []
      }
      courses: {
        Row: {
          audience: Database["public"]["Enums"]["audience"]
          content_key: string
          end_date: string | null
          id: string
          level_id: string
          min_attendance: number
          pass_grade: number
          start_date: string | null
          title: string
          weeks: number
          weights: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          audience: Database["public"]["Enums"]["audience"]
          content_key: string
          end_date?: string | null
          id?: string
          level_id: string
          min_attendance?: number
          pass_grade?: number
          start_date?: string | null
          title: string
          weeks?: number
          weights: NonNullable<Json>
        }
        Update: {
          audience?: Database["public"]["Enums"]["audience"]
          content_key?: string
          end_date?: string | null
          id?: string
          level_id?: string
          min_attendance?: number
          pass_grade?: number
          start_date?: string | null
          title?: string
          weeks?: number
          weights?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "courses_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "levels"
            referencedColumns: ["id"]
          },
        ]
      }
      enrollments: {
        Row: {
          created_at: string
          group_id: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_id: string
          student_id: string
        }
        Update: {
          created_at?: string
          group_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollments_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enrollments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      final_assessments: {
        Row: {
          course_id: string
          feedback: string | null
          grade: number
          graded_by: string | null
          rubric_scores: Json | null
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          feedback?: string | null
          grade: number
          graded_by?: string | null
          rubric_scores?: Json | null
          student_id: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          feedback?: string | null
          grade?: number
          graded_by?: string | null
          rubric_scores?: Json | null
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "final_assessments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "final_assessments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      group_teachers: {
        Row: {
          group_id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          group_id: string
          teacher_id: string
        }
        Update: {
          group_id?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_teachers_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_teachers_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      groups: {
        Row: {
          course_id: string
          created_at: string
          id: string
          meeting_url: string
          name: string
          schedule: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          meeting_url?: string
          name: string
          schedule?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          meeting_url?: string
          name?: string
          schedule?: string
        }
        Relationships: [
          {
            foreignKeyName: "groups_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      guardian_links: {
        Row: {
          guardian_id: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          guardian_id: string
          student_id: string
        }
        Update: {
          guardian_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "guardian_links_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guardian_links_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      levels: {
        Row: {
          id: string
          name: string
          program_id: string
          sort: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          name: string
          program_id: string
          sort?: number
        }
        Update: {
          id?: string
          name?: string
          program_id?: string
          sort?: number
        }
        Relationships: [
          {
            foreignKeyName: "levels_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          active: boolean
          audience: Database["public"]["Enums"]["audience"] | null
          created_at: string
          email: string
          full_name: string
          id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          audience?: Database["public"]["Enums"]["audience"] | null
          created_at?: string
          email?: string
          full_name?: string
          id: string
        }
        Update: {
          active?: boolean
          audience?: Database["public"]["Enums"]["audience"] | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
        }
        Relationships: []
      }
      programs: {
        Row: {
          active: boolean
          area_id: string
          id: string
          name: string
          slug: string
          sort: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          area_id: string
          id?: string
          name: string
          slug: string
          sort?: number
        }
        Update: {
          active?: boolean
          area_id?: string
          id?: string
          name?: string
          slug?: string
          sort?: number
        }
        Relationships: [
          {
            foreignKeyName: "programs_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id"]
          },
        ]
      }
      progress: {
        Row: {
          activity_key: string
          attempts: number
          completed: boolean
          course_id: string
          data: NonNullable<Json>
          id: string
          max_score: number
          score: number
          student_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_key: string
          attempts?: number
          completed?: boolean
          course_id: string
          data?: NonNullable<Json>
          id?: string
          max_score?: number
          score?: number
          student_id: string
          updated_at?: string
        }
        Update: {
          activity_key?: string
          attempts?: number
          completed?: boolean
          course_id?: string
          data?: NonNullable<Json>
          id?: string
          max_score?: number
          score?: number
          student_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "progress_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "progress_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      submissions: {
        Row: {
          course_id: string
          created_at: string
          feedback: string | null
          file_path: string | null
          file_type: string | null
          grade: number | null
          graded_at: string | null
          graded_by: string | null
          id: string
          rubric_scores: Json | null
          student_id: string
          submitted_by: string
          text_answer: string
          updated_at: string
          week: number
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          feedback?: string | null
          file_path?: string | null
          file_type?: string | null
          grade?: number | null
          graded_at?: string | null
          graded_by?: string | null
          id?: string
          rubric_scores?: Json | null
          student_id: string
          submitted_by: string
          text_answer?: string
          updated_at?: string
          week: number
        }
        Update: {
          course_id?: string
          created_at?: string
          feedback?: string | null
          file_path?: string | null
          file_type?: string | null
          grade?: number | null
          graded_at?: string | null
          graded_by?: string | null
          id?: string
          rubric_scores?: Json | null
          student_id?: string
          submitted_by?: string
          text_answer?: string
          updated_at?: string
          week?: number
        }
        Relationships: [
          {
            foreignKeyName: "submissions_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submissions_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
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
      can_see_profile: { Args: { _id: string }; Returns: boolean }
      can_see_student: { Args: { _student: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_guardian_of: { Args: { _student: string }; Returns: boolean }
      my_group_ids: { Args: Record<PropertyKey, never>; Returns: string[] }
      teaches_group: { Args: { _group: string }; Returns: boolean }
      teaches_student: { Args: { _student: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "teacher" | "student" | "guardian"
      audience: "kids" | "adults"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "teacher", "student", "guardian"],
      audience: ["kids", "adults"],
    },
  },
} as const
