const TOKEN_KEY = "jwtToken";
const ROLE_KEY = "role";

const userAuth = {
  //save token
  setToken: (token: string) => {
    localStorage.setItem(TOKEN_KEY, token);
  },

  //save role
  setRole: (role: string) => {
    localStorage.setItem(ROLE_KEY, role);
  },

  //get token
  getToken: (): string | null => {
    return localStorage.getItem(TOKEN_KEY);
  },

  //get role
  getRole: (): string | null => {
    return localStorage.getItem(ROLE_KEY);
  },

  // clear storage
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
  },

  //Checking if there are any member loggedin
  isLoggedIn: (): boolean => {
    return !!localStorage.getItem(TOKEN_KEY);
  },
};

export default userAuth;
