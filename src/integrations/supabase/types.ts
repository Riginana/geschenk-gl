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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          phone?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
      frame_prices: {
        Row: {
          created_at: string
          discount_percent: number
          id: string
          material: string | null
          price_cents: number
          product_id: string | null
          size: string
          updated_at: string
          variant: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discount_percent?: number
          id?: string
          material?: string | null
          price_cents: number
          product_id?: string | null
          size: string
          updated_at?: string
          variant: string
        }
        Update: {
          created_at?: string
          discount_percent?: number
          id?: string
          material?: string | null
          price_cents?: number
          product_id?: string | null
          size?: string
          updated_at?: string
          variant?: string
        }
        Relationships: [
          {
            foreignKeyName: "frame_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      holzplatte_prices: {
        Row: {
          created_at: string
          discount_percent: number
          id: string
          original_price: number
          product_id: string | null
          size: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discount_percent?: number
          id?: string
          original_price: number
          product_id?: string | null
          size: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          discount_percent?: number
          id?: string
          original_price?: number
          product_id?: string | null
          size?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "holzplatte_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          locale: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          locale?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          locale?: string
        }
        Relationships: []
      }
      occasions: {
        Row: {
          created_at: string
          id: string
          name_de: string
          name_en: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name_de: string
          name_en?: string
          slug: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          name_de?: string
          name_en?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      orders: {
        Row: {
          address: NonNullable<Json>
          created_at: string
          email: string
          id: string
          items: NonNullable<Json>
          locale: string
          payment_environment: string
          payment_method: string
          shipped_at: string | null
          shipping_cents: number
          shipping_email_sent_at: string | null
          shipping_method: string
          status: Database["public"]["Enums"]["order_status"]
          stripe_session_id: string | null
          subtotal_cents: number
          total_cents: number
          tracking_carrier: string | null
          tracking_number: string | null
        }
        ComputedFields: never
        Insert: {
          address: NonNullable<Json>
          created_at?: string
          email: string
          id?: string
          items: NonNullable<Json>
          locale?: string
          payment_environment?: string
          payment_method: string
          shipped_at?: string | null
          shipping_cents: number
          shipping_email_sent_at?: string | null
          shipping_method: string
          status?: Database["public"]["Enums"]["order_status"]
          stripe_session_id?: string | null
          subtotal_cents: number
          total_cents: number
          tracking_carrier?: string | null
          tracking_number?: string | null
        }
        Update: {
          address?: NonNullable<Json>
          created_at?: string
          email?: string
          id?: string
          items?: NonNullable<Json>
          locale?: string
          payment_environment?: string
          payment_method?: string
          shipped_at?: string | null
          shipping_cents?: number
          shipping_email_sent_at?: string | null
          shipping_method?: string
          status?: Database["public"]["Enums"]["order_status"]
          stripe_session_id?: string | null
          subtotal_cents?: number
          total_cents?: number
          tracking_carrier?: string | null
          tracking_number?: string | null
        }
        Relationships: []
      }
      personalization_blocks: {
        Row: {
          created_at: string
          description_de: string
          description_en: string
          error_de: string
          error_en: string
          field_key: string
          field_type: string
          hidden: boolean
          hint_de: string
          hint_en: string
          id: string
          internal_name: string
          is_active: boolean
          max_length: number
          min_length: number
          options: NonNullable<Json>
          overrides_block_id: string | null
          placeholder_de: string
          placeholder_en: string
          required: boolean
          scope: string
          scope_value: string
          sort_order: number
          title_de: string
          title_en: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description_de?: string
          description_en?: string
          error_de?: string
          error_en?: string
          field_key: string
          field_type?: string
          hidden?: boolean
          hint_de?: string
          hint_en?: string
          id?: string
          internal_name: string
          is_active?: boolean
          max_length?: number
          min_length?: number
          options?: NonNullable<Json>
          overrides_block_id?: string | null
          placeholder_de?: string
          placeholder_en?: string
          required?: boolean
          scope?: string
          scope_value?: string
          sort_order?: number
          title_de?: string
          title_en?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description_de?: string
          description_en?: string
          error_de?: string
          error_en?: string
          field_key?: string
          field_type?: string
          hidden?: boolean
          hint_de?: string
          hint_en?: string
          id?: string
          internal_name?: string
          is_active?: boolean
          max_length?: number
          min_length?: number
          options?: NonNullable<Json>
          overrides_block_id?: string | null
          placeholder_de?: string
          placeholder_en?: string
          required?: boolean
          scope?: string
          scope_value?: string
          sort_order?: number
          title_de?: string
          title_en?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "personalization_blocks_overrides_block_id_fkey"
            columns: ["overrides_block_id"]
            isOneToOne: false
            referencedRelation: "personalization_blocks"
            referencedColumns: ["id"]
          },
        ]
      }
      personalization_sections: {
        Row: {
          heading_de: string
          heading_en: string
          id: string
          scope: string
          scope_value: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          heading_de?: string
          heading_en?: string
          id?: string
          scope: string
          scope_value?: string
          updated_at?: string
        }
        Update: {
          heading_de?: string
          heading_en?: string
          id?: string
          scope?: string
          scope_value?: string
          updated_at?: string
        }
        Relationships: []
      }
      product_images: {
        Row: {
          alt: string | null
          created_at: string
          id: string
          product_id: string
          role: string
          sort_order: number
          url: string
        }
        ComputedFields: never
        Insert: {
          alt?: string | null
          created_at?: string
          id?: string
          product_id: string
          role: string
          sort_order?: number
          url: string
        }
        Update: {
          alt?: string | null
          created_at?: string
          id?: string
          product_id?: string
          role?: string
          sort_order?: number
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_motifs: {
        Row: {
          allows_custom_text: boolean
          created_at: string
          custom_text_max_length: number
          description: string
          id: string
          is_active: boolean
          number: number
          predefined_text: string
          preview_image_url: string | null
          price_delta_cents: number
          product_id: string
          requires_custom_text: boolean
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allows_custom_text?: boolean
          created_at?: string
          custom_text_max_length?: number
          description?: string
          id?: string
          is_active?: boolean
          number: number
          predefined_text?: string
          preview_image_url?: string | null
          price_delta_cents?: number
          product_id: string
          requires_custom_text?: boolean
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          allows_custom_text?: boolean
          created_at?: string
          custom_text_max_length?: number
          description?: string
          id?: string
          is_active?: boolean
          number?: number
          predefined_text?: string
          preview_image_url?: string | null
          price_delta_cents?: number
          product_id?: string
          requires_custom_text?: boolean
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_motifs_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_size_variants: {
        Row: {
          created_at: string
          dimensions: string
          discount_percent: number
          id: string
          is_active: boolean
          is_default: boolean
          label: string
          price_cents: number
          product_id: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dimensions?: string
          discount_percent?: number
          id?: string
          is_active?: boolean
          is_default?: boolean
          label: string
          price_cents?: number
          product_id: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          dimensions?: string
          discount_percent?: number
          id?: string
          is_active?: boolean
          is_default?: boolean
          label?: string
          price_cents?: number
          product_id?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_size_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          created_at: string
          format: string | null
          id: string
          is_default: boolean
          material: string
          price_cents: number
          product_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          format?: string | null
          id?: string
          is_default?: boolean
          material: string
          price_cents: number
          product_id: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          format?: string | null
          id?: string
          is_default?: boolean
          material?: string
          price_cents?: number
          product_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          badge: string | null
          base_price_cents: number
          category: string
          created_at: string
          description_de: string
          description_en: string
          discount_percent: number
          frame_material: string
          hero_image: string | null
          hover_image: string | null
          id: string
          in_stock: boolean
          is_active: boolean
          is_bestseller: boolean
          is_featured: boolean
          material: string
          material_label: string | null
          meta_description_de: string | null
          meta_description_en: string | null
          name_de: string
          name_en: string
          occasion: string
          product_video_url: string | null
          slug: string
          sort_order: number
          tags: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          badge?: string | null
          base_price_cents: number
          category?: string
          created_at?: string
          description_de: string
          description_en: string
          discount_percent?: number
          frame_material?: string
          hero_image?: string | null
          hover_image?: string | null
          id?: string
          in_stock?: boolean
          is_active?: boolean
          is_bestseller?: boolean
          is_featured?: boolean
          material?: string
          material_label?: string | null
          meta_description_de?: string | null
          meta_description_en?: string | null
          name_de: string
          name_en: string
          occasion: string
          product_video_url?: string | null
          slug: string
          sort_order?: number
          tags?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          badge?: string | null
          base_price_cents?: number
          category?: string
          created_at?: string
          description_de?: string
          description_en?: string
          discount_percent?: number
          frame_material?: string
          hero_image?: string | null
          hover_image?: string | null
          id?: string
          in_stock?: boolean
          is_active?: boolean
          is_bestseller?: boolean
          is_featured?: boolean
          material?: string
          material_label?: string | null
          meta_description_de?: string | null
          meta_description_en?: string | null
          name_de?: string
          name_en?: string
          occasion?: string
          product_video_url?: string | null
          slug?: string
          sort_order?: number
          tags?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          created_at: string
          customer_name: string
          id: string
          is_published: boolean
          occasion: string | null
          photo_url: string | null
          product_id: string | null
          rating: number
          text_de: string
          text_en: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name: string
          id?: string
          is_published?: boolean
          occasion?: string | null
          photo_url?: string | null
          product_id?: string | null
          rating: number
          text_de: string
          text_en: string
        }
        Update: {
          created_at?: string
          customer_name?: string
          id?: string
          is_published?: boolean
          occasion?: string | null
          photo_url?: string | null
          product_id?: string | null
          rating?: number
          text_de?: string
          text_en?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          address_city: string | null
          address_street: string | null
          address_zip: string | null
          email: string | null
          facebook: string | null
          id: number
          impressum_owner_name: string | null
          impressum_vat_id: string | null
          instagram: string | null
          map_lat: number | null
          map_lng: number | null
          phone: string | null
          updated_at: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          address_city?: string | null
          address_street?: string | null
          address_zip?: string | null
          email?: string | null
          facebook?: string | null
          id?: number
          impressum_owner_name?: string | null
          impressum_vat_id?: string | null
          instagram?: string | null
          map_lat?: number | null
          map_lng?: number | null
          phone?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          address_city?: string | null
          address_street?: string | null
          address_zip?: string | null
          email?: string | null
          facebook?: string | null
          id?: number
          impressum_owner_name?: string | null
          impressum_vat_id?: string | null
          instagram?: string | null
          map_lat?: number | null
          map_lng?: number | null
          phone?: string | null
          updated_at?: string
          whatsapp?: string | null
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
        ComputedFields: never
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
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
      order_status: "pending" | "paid" | "shipped" | "done" | "cancelled"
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
      app_role: ["admin", "user"],
      order_status: ["pending", "paid", "shipped", "done", "cancelled"],
    },
  },
} as const
