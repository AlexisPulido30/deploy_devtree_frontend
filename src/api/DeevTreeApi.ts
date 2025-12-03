import { isAxiosError } from "axios";
import api from "../config/axios";
import type { User, UserHandle } from "../types";
///import type { ProfileForm } from "../types";

export async function getUser() {
  const token = localStorage.getItem("AUTH_TOKEN");
  try {
    const { data } = await api<User>("/user", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.error);
    }
  }
}

export async function updateProfile(formData: User) {
  try {
    const { data } = await api.patch<string>("/user", formData);
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.error);
    }
  }
}

export async function uploadImage(file: File) {
  let formData = new FormData()
  formData.append('file', file)
  try {
    const { data: {image} } : {data: {image: string}} = await api.post('/user/image', formData)
    return image
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.error);
    }
  }
}


export async function getUserByHandle(handle: string) {
  try {
    const url = `/${handle}`;
    const { data } = await api<UserHandle>(url);
    return data;
  } catch (error) {

    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.error);
    }

    throw new Error("Error desconocido al obtener el usuario");
  }
}


export async function searchByHandle(handle: string) {
    try {
        const { data } = await api.post<string>('/search', {handle})
        return data
    } catch (error) {
        if (isAxiosError (error) && error.response) {
            throw new Error(error.response.data.error)
        }
    }
}

