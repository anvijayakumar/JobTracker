import React from 'react'
import axiosInstance from '../api/axios'

export const loginUser = async (data) => {
  const response = await axiosInstance.post('/auth/login', data)
  return response.data
}

export const signupUser = async (data) => {
  const response = await axiosInstance.post('/auth/register', data)
  return response.data
}