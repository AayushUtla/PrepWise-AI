export const signupUser = (email, password) => {

  const users =
    JSON.parse(localStorage.getItem("users")) || []

  const existingUser =
    users.find((user) => user.email === email)

  if (existingUser) {

    return {
      success: false,
      message: "User already exists"
    }

  }

  users.push({ email, password })

  localStorage.setItem(
    "users",
    JSON.stringify(users)
  )

  return {
    success: true
  }
}

export const loginUser = (email, password) => {

  const users =
    JSON.parse(localStorage.getItem("users")) || []

  const validUser =
    users.find(
      (user) =>
        user.email === email &&
        user.password === password
    )

  if (!validUser) {

    return {
      success: false,
      message: "Invalid Credentials"
    }

  }

  localStorage.setItem(
    "loggedInUser",
    JSON.stringify(validUser)
  )

  return {
    success: true
  }
}

export const logoutUser = () => {

  localStorage.removeItem("loggedInUser")

}

export const isAuthenticated = () => {

  return !!localStorage.getItem(
    "loggedInUser"
  )

}