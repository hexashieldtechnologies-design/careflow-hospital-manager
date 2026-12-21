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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          created_at: string
          date: string
          department: string
          doctor_id: string
          id: string
          legacy_id: string | null
          notes: string | null
          patient_id: string
          status: string
          time_slot: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          department: string
          doctor_id: string
          id?: string
          legacy_id?: string | null
          notes?: string | null
          patient_id: string
          status?: string
          time_slot: string
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date?: string
          department?: string
          doctor_id?: string
          id?: string
          legacy_id?: string | null
          notes?: string | null
          patient_id?: string
          status?: string
          time_slot?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      beds: {
        Row: {
          admitted_at: string | null
          created_at: string
          id: string
          legacy_id: string | null
          number: string
          patient_id: string | null
          room: string
          status: string
          updated_at: string
          ward: string
        }
        ComputedFields: never
        Insert: {
          admitted_at?: string | null
          created_at?: string
          id?: string
          legacy_id?: string | null
          number: string
          patient_id?: string | null
          room: string
          status?: string
          updated_at?: string
          ward: string
        }
        Update: {
          admitted_at?: string | null
          created_at?: string
          id?: string
          legacy_id?: string | null
          number?: string
          patient_id?: string | null
          room?: string
          status?: string
          updated_at?: string
          ward?: string
        }
        Relationships: [
          {
            foreignKeyName: "beds_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      consultations: {
        Row: {
          appointment_id: string | null
          assessment: string
          created_at: string
          diagnosis: string | null
          doctor_id: string
          icd_code: string | null
          id: string
          legacy_id: string | null
          objective: string
          patient_id: string
          plan: string
          prescriptions: NonNullable<Json>
          status: string
          subjective: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          assessment?: string
          created_at?: string
          diagnosis?: string | null
          doctor_id: string
          icd_code?: string | null
          id?: string
          legacy_id?: string | null
          objective?: string
          patient_id: string
          plan?: string
          prescriptions?: NonNullable<Json>
          status?: string
          subjective?: string
          updated_at?: string
        }
        Update: {
          appointment_id?: string | null
          assessment?: string
          created_at?: string
          diagnosis?: string | null
          doctor_id?: string
          icd_code?: string | null
          id?: string
          legacy_id?: string | null
          objective?: string
          patient_id?: string
          plan?: string
          prescriptions?: NonNullable<Json>
          status?: string
          subjective?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultations_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultations_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultations_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          created_at: string
          id: string
          invoice_number: string | null
          items: NonNullable<Json>
          legacy_id: string | null
          notes: string | null
          paid_amount: number
          patient_id: string
          payment_method: string | null
          status: string
          total: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          invoice_number?: string | null
          items?: NonNullable<Json>
          legacy_id?: string | null
          notes?: string | null
          paid_amount?: number
          patient_id: string
          payment_method?: string | null
          status?: string
          total: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          invoice_number?: string | null
          items?: NonNullable<Json>
          legacy_id?: string | null
          notes?: string | null
          paid_amount?: number
          patient_id?: string
          payment_method?: string | null
          status?: string
          total?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      lab_orders: {
        Row: {
          created_at: string
          doctor_id: string
          id: string
          legacy_id: string | null
          notes: string | null
          patient_id: string
          priority: string
          results: string | null
          status: string
          tests: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          doctor_id: string
          id?: string
          legacy_id?: string | null
          notes?: string | null
          patient_id: string
          priority?: string
          results?: string | null
          status?: string
          tests?: string[]
          updated_at?: string
        }
        Update: {
          created_at?: string
          doctor_id?: string
          id?: string
          legacy_id?: string | null
          notes?: string | null
          patient_id?: string
          priority?: string
          results?: string | null
          status?: string
          tests?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lab_orders_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lab_orders_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      medicines: {
        Row: {
          batch: string
          category: string | null
          created_at: string
          expiry: string
          generic_name: string | null
          id: string
          legacy_id: string | null
          manufacturer: string | null
          name: string
          price: number
          reorder_level: number
          stock: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          batch: string
          category?: string | null
          created_at?: string
          expiry: string
          generic_name?: string | null
          id?: string
          legacy_id?: string | null
          manufacturer?: string | null
          name: string
          price: number
          reorder_level?: number
          stock?: number
          updated_at?: string
        }
        Update: {
          batch?: string
          category?: string | null
          created_at?: string
          expiry?: string
          generic_name?: string | null
          id?: string
          legacy_id?: string | null
          manufacturer?: string | null
          name?: string
          price?: number
          reorder_level?: number
          stock?: number
          updated_at?: string
        }
        Relationships: []
      }
      patients: {
        Row: {
          address: NonNullable<Json>
          allergies: string[]
          blood_group: string | null
          chronic_conditions: string[]
          created_at: string
          created_by: string | null
          dob: string
          email: string | null
          emergency_contact: NonNullable<Json>
          first_name: string
          gender: string
          id: string
          is_active: boolean
          last_name: string
          legacy_id: string | null
          mobile: string
          photo_url: string | null
          uhid: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: NonNullable<Json>
          allergies?: string[]
          blood_group?: string | null
          chronic_conditions?: string[]
          created_at?: string
          created_by?: string | null
          dob: string
          email?: string | null
          emergency_contact?: NonNullable<Json>
          first_name: string
          gender: string
          id?: string
          is_active?: boolean
          last_name: string
          legacy_id?: string | null
          mobile: string
          photo_url?: string | null
          uhid?: string | null
          updated_at?: string
        }
        Update: {
          address?: NonNullable<Json>
          allergies?: string[]
          blood_group?: string | null
          chronic_conditions?: string[]
          created_at?: string
          created_by?: string | null
          dob?: string
          email?: string | null
          emergency_contact?: NonNullable<Json>
          first_name?: string
          gender?: string
          id?: string
          is_active?: boolean
          last_name?: string
          legacy_id?: string | null
          mobile?: string
          photo_url?: string | null
          uhid?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "patients_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          first_name: string
          id: string
          is_active: boolean
          last_name: string
          legacy_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          first_name?: string
          id: string
          is_active?: boolean
          last_name?: string
          legacy_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          first_name?: string
          id?: string
          is_active?: boolean
          last_name?: string
          legacy_id?: string | null
          updated_at?: string
        }
        Relationships: []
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
      can_register_patients: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_staff: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      app_role:
        | "super_admin"
        | "admin"
        | "doctor"
        | "nurse"
        | "receptionist"
        | "pharmacist"
        | "lab_tech"
        | "accountant"
        | "patient"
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
      app_role: [
        "super_admin",
        "admin",
        "doctor",
        "nurse",
        "receptionist",
        "pharmacist",
        "lab_tech",
        "accountant",
        "patient",
      ],
    },
  },
} as const
