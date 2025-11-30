const Aboutpage = async ({ params }: { params: { id: string } }) => {
  const { id } = params; // এখানে await লাগবে না

  const res = await fetch(`https://abc.madrasatuahmad.com/api/courses/${id}`, {
    cache: "no-store", // optional (data refresh রাখতে চাইলে)
  });

  const data = await res.json();

  const singleCourse = data.data;

  if (!singleCourse) {
    return <div>Course not found!</div>;
  }

  return (
    <div>
      <h1>{singleCourse.title}</h1>
      <p>{singleCourse.description}</p>
    </div>
  );
};

export default Aboutpage;
