import { supabase } from "./supabaseClient";

// ---------- Auth ----------
export async function login(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error("Invalid email or password.");
  return data;
}

export async function changePassword(newPassword) {
  const { data, error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw new Error(error.message);
  return data;
}

export async function logout() {
  await supabase.auth.signOut();
}

// ---------- Departments ----------
export async function getDepartments() {
  const { data, error } = await supabase.from("department").select("*").order("department_id");
  if (error) throw new Error(error.message);
  return data;
}

export async function addDepartment(name) {
  const { data, error } = await supabase.from("department").insert({ name }).select().single();
  if (error) throw new Error(error.message);
  return data;
}

// ---------- Teams ----------
export async function getTeams(departmentId) {
  const { data, error } = await supabase.from("team").select("*").eq("department_id", departmentId);
  if (error) throw new Error(error.message);
  return data;
}

export async function addTeam(name, departmentId) {
  const { data, error } = await supabase.from("team").insert({ name, department_id: departmentId }).select().single();
  if (error) throw new Error(error.message);
  return data;
}

// ---------- Employees ----------
export async function getEmployees(teamId) {
  const { data, error } = await supabase.from("employee").select("*").eq("team_id", teamId);
  if (error) throw new Error(error.message);
  return data;
}

export async function updateEmployee(id, emp) {
  const { data, error } = await supabase
    .from("employee")
    .update(emp)
    .eq("employee_id", id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function getEmployee(id) {
  const { data, error } = await supabase.from("employee").select("*").eq("employee_id", id).single();
  if (error) throw new Error(error.message);
  return data;
}

export async function addEmployee(emp) {
  const { data, error } = await supabase.from("employee").insert(emp).select().single();
  if (error) throw new Error(error.message);
  return data;
}

// ---------- Documents ----------
export async function getDocuments(employeeId) {
  const { data, error } = await supabase.from("document").select("*").eq("employee_id", employeeId);
  if (error) throw new Error(error.message);
  return data;
}

export async function uploadDocument(employeeId, file) {
  const filePath = `${employeeId}/${Date.now()}_${file.name}`;

  const { error: uploadError } = await supabase.storage.from("documents").upload(filePath, file);
  if (uploadError) throw new Error(uploadError.message);

  const { data, error } = await supabase
    .from("document")
    .insert({ employee_id: employeeId, file_name: file.name, storage_path: filePath })
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export function documentUrl(storagePath) {
  const { data } = supabase.storage.from("documents").getPublicUrl(storagePath);
  return data.publicUrl;
}
export async function getAllEmployees() {
  const { data, error } = await supabase
    .from("employee")
    .select("*, team:team_id(name, department:department_id(name))")
    .order("employee_id");
  if (error) throw new Error(error.message);
  return data;
}