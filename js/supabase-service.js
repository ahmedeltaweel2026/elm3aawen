// js/supabase-service.js — قاعدة بيانات منصة المُعَاوِن على Supabase
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

export const SUPABASE_URL = "https://uwwxmbfyasmyhhultapo.supabase.co";
export const SUPABASE_KEY = "sb_publishable_a9MFmWBKuPlDc9LoSwRvfQ_h5sWL0DD";
export const BOOTSTRAP_ADMIN_EMAIL = "ahmedeltaweel2026@gmail.com";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// شرائح البيانات الثماني (صف لكل شريحة في جدول platform_data)
export const SHARD_IDS = {
    config: "sec_config",
    members: "sec_members",
    library: "sec_library",
    jurisdictions: "sec_jurisdictions",
    defenses: "sec_defenses",
    checklists: "sec_checklists",
    forms: "sec_forms",
    qayds: "sec_qayds"
};

// إنشاء حساب أدمن جديد دون إخراج المدير الحالي من جلسته
export async function createAdminAuthAccount(email, password) {
    const secondary = createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: false, autoRefreshToken: false, storageKey: "admin-creator-" + Date.now() }
    });
    const { data, error } = await secondary.auth.signUp({ email, password });
    if (error) throw error;
    if (!data.user) throw new Error("تعذر إنشاء الحساب");
    await secondary.auth.signOut().catch(() => {});
    return data.user.id;
}

export async function hashPin(pin) {
    const raw = String(pin || "").trim();
    if (!window.crypto || !window.crypto.subtle) return raw;
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

export function cleanLegalString(str) {
    if (!str) return "";
    return String(str).replace(/\[cite:\s*[\d,\s]+\]/gi, "").trim();
}

export const JUDICIAL_RANK_BADGES = {
    "نائب رئيس هيئة النيابة الإدارية": { badge: "bg-amber-100 text-amber-900 border border-amber-400 font-extrabold", titleGreeting: "معالي المستشار الجليل", icon: "👑" },
    "وكيل عام أول": { badge: "bg-judicial-900 text-judicial-gold border border-judicial-gold font-bold", titleGreeting: "معالي المستشار", icon: "⚜️" },
    "وكيل عام": { badge: "bg-judicial-800 text-judicial-gold border border-judicial-gold/60 font-bold", titleGreeting: "معالي المستشار", icon: "⚜️" },
    "رئيس نيابة إدارية من الفئة (أ)": { badge: "bg-emerald-100 text-emerald-900 border border-emerald-400 font-bold", titleGreeting: "سيادة المستشار", icon: "⚖️" },
    "رئيس نيابة إدارية من الفئة (ب)": { badge: "bg-emerald-50 text-emerald-800 border border-emerald-300 font-bold", titleGreeting: "سيادة المستشار", icon: "⚖️" },
    "وكيل نيابة إدارية من الفئة الممتازة": { badge: "bg-blue-100 text-blue-900 border border-blue-400 font-bold", titleGreeting: "معالي الزميل المستشار", icon: "✒️" },
    "وكيل نيابة إدارية": { badge: "bg-blue-50 text-blue-800 border border-blue-300 font-semibold", titleGreeting: "معالي الزميل المستشار", icon: "✒️" },
    "مساعد نيابة إدارية": { badge: "bg-slate-100 text-slate-800 border border-slate-300 font-semibold", titleGreeting: "معالي الزميل المستشار", icon: "✒️" },
    "معاون نيابة إدارية": { badge: "bg-amber-50 text-amber-800 border border-amber-200 font-semibold", titleGreeting: "معالي الزميل المستشار", icon: "✒️" }
};