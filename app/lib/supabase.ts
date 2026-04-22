import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://oopmsjhswalrnwldyjmb.supabase.co"
const supabaseKey = "sb_publishable_zpZfvcoKqYD9xMIDSZo2Yw_m9T47N6u "

export const supabase = createClient(supabaseUrl, supabaseKey)