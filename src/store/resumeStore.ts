import { create } from "zustand";
import { ResumeData, Experience, Education, PersonalInfo } from "@/types/resume";
import { saveToStorage, loadFromStorage } from "@/lib/storage";

const emptyResume: ResumeData = {
  personal: { name: "", title: "", phone: "", email: "", city: "" },
  experience: [],
  education: [],
  skills: [],
};

let saveTimer: ReturnType<typeof setTimeout> | null = null;

function debouncedSave(data: ResumeData) {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => saveToStorage(data), 1000);
}

interface ResumeStore extends ResumeData {
  updatePersonal: (field: keyof PersonalInfo, value: string) => void;
  addExperience: () => void;
  updateExperience: (id: string, field: keyof Experience, value: string) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, field: keyof Education, value: string) => void;
  removeEducation: (id: string) => void;
  addSkill: (skill: string) => void;
  removeSkill: (skill: string) => void;
  loadSaved: () => void;
}

export const useResumeStore = create<ResumeStore>((set) => ({
  ...emptyResume,

  updatePersonal: (field, value) => {
    set((s) => {
      const next = { personal: { ...s.personal, [field]: value } };
      debouncedSave({ ...s, ...next });
      return next;
    });
  },

  addExperience: () => {
    set((s) => {
      const exp: Experience = {
        id: crypto.randomUUID(),
        company: "", position: "", startDate: "", endDate: "", description: "",
      };
      const next = { experience: [...s.experience, exp] };
      debouncedSave({ ...s, ...next });
      return next;
    });
  },

  updateExperience: (id, field, value) => {
    set((s) => {
      const next = {
        experience: s.experience.map((e) =>
          e.id === id ? { ...e, [field]: value } : e
        ),
      };
      debouncedSave({ ...s, ...next });
      return next;
    });
  },

  removeExperience: (id) => {
    set((s) => {
      const next = { experience: s.experience.filter((e) => e.id !== id) };
      debouncedSave({ ...s, ...next });
      return next;
    });
  },

  addEducation: () => {
    set((s) => {
      const edu: Education = {
        id: crypto.randomUUID(),
        school: "", major: "", degree: "", startDate: "", endDate: "",
      };
      const next = { education: [...s.education, edu] };
      debouncedSave({ ...s, ...next });
      return next;
    });
  },

  updateEducation: (id, field, value) => {
    set((s) => {
      const next = {
        education: s.education.map((e) =>
          e.id === id ? { ...e, [field]: value } : e
        ),
      };
      debouncedSave({ ...s, ...next });
      return next;
    });
  },

  removeEducation: (id) => {
    set((s) => {
      const next = { education: s.education.filter((e) => e.id !== id) };
      debouncedSave({ ...s, ...next });
      return next;
    });
  },

  addSkill: (skill) => {
    set((s) => {
      if (s.skills.includes(skill)) return s;
      const next = { skills: [...s.skills, skill] };
      debouncedSave({ ...s, ...next });
      return next;
    });
  },

  removeSkill: (skill) => {
    set((s) => {
      const next = { skills: s.skills.filter((sk) => sk !== skill) };
      debouncedSave({ ...s, ...next });
      return next;
    });
  },

  loadSaved: () => {
    const saved = loadFromStorage();
    if (saved) set(saved);
  },
}));
