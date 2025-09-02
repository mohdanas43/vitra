import axiosInstance from "./axiosinstance"; // Import your axios instance
export async function fetchblogsbyslug(slug) {
  try {
    const response = await axiosInstance.get(
      `/blogs?filters[slug]=${slug}&populate=*`
    ); // Adjust the endpoint as needed
    return response.data;
  } catch (error) {
    console.error("Error fetching blog:", error);
    throw error;
  }
}
