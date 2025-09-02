import instance from "./axiosinstance";
export async function fetchblogs(blogsno) {
  try {
    const response = await instance.get(
      `/blogs?pagination[page]=1&pagination[pageSize]=${blogsno}&populate=*`
    );
    // console.log(response)
    return response.data;
  } catch (error) {
    console.error("Error fetching blog:", error);
    return null;
  }
}
