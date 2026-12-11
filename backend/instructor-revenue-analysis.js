const dotenv = require("dotenv");
dotenv.config();

async function fetchData() {
  try {
    // Fetch instructor, course, and enrollment data from the API.
    const response = await axios.get(process.env.INSTRUCTOR_DATASET_API_URL);

    console.log(JSON.stringify(response.data, null, 2));

    // Q1. Extract and retrieve the list of all instructors from the API response.
    const instructors = response.data.hard.dataset.instructors;
    console.log("instructors:", instructors);
    console.log("First instructor:", instructors[0]);

    // Q2. Iterate through all instructors and retrieve their respective courses.
    const all_courses = instructors.map((instructor) => {
      const courses = instructor.courses.map((course) => {
        return course;
      });
      return courses;
    });
    console.log("all courses:", all_courses);

    // Q3. Iterate through all instructors, their courses, and retrieve all enrollments.
    const all_enrollments = instructors.map((instructor) => {
      const courses = instructor.courses.map((course) => {
        const enrollments = course.enrollments.map((enrollment) => {
          return enrollment;
        });
        return enrollments;
      });
      return courses;
    });

    console.log("all enrollments:", all_enrollments);
    console.log("All enrollments:", JSON.stringify(all_enrollments, null, 2));

    // Q4. Filter enrollments to include only those with paid payment status and completed status.
    const filter_enrollments = instructors.map((instructor) => {
      const course = instructor.courses.map((c) => {
        const enrollments = c.enrollments.filter((e) => {
          return e.payment_status === "paid" && e.completed === true;
        });
        return enrollments;
      });
      return course;
    });

    console.log(
      "filtered enrollments:",
      JSON.stringify(filter_enrollments, null, 2),
    );

    // Q5. Calculate the total revenue for each instructor using eligible enrollments.
    // Include only paid and completed enrollments, and sum their amount values across all courses.
    const total_revenue = instructors.map((instructor) => {
      const instructor_revenue = instructor.courses.reduce((acc, c) => {
        const enrollments = c.enrollments.filter((e) => {
          return e.payment_status === "paid" && e.completed === true;
        });

        const total = enrollments.reduce((acc, e) => {
          return acc + e.amount;
        }, 0);

        return acc + total;
      }, 0);

      return {
        instructor_id: instructor.instructor_id,
        name: instructor.name,
        total_revenue: instructor_revenue,
      };
    });

    console.log("total revenue:", total_revenue);

    // Q6. Calculate the total number of eligible enrollments for each instructor across all their courses.
    // Count only enrollments with paid payment status and completed status.
    const enrollment_count = instructors.map((i) => {
      const total_enrollments = i.courses.reduce((acc, c) => {
        const validatedEntrollments = c.enrollments.filter((e) => {
          return e.payment_status === "paid" && e.completed === true;
        });

        return acc + validatedEntrollments.length;
      }, 0);
      return {
        instructor_id: i.instructor_id,
        name: i.name,
        enrollment_count: total_enrollments,
      };
    });
    console.log("total enrollment:", enrollment_count);

    // Q7. Sort instructors by total revenue in descending order (highest to lowest).
    const sort_revenues = total_revenue.sort((a, b) => {
      return b.total_revenue - a.total_revenue;
    });
    console.log("sorted revenues:", sort_revenues);

    // Q8. Retrieve the top 3 instructors with the highest total revenue.
    const top_instructors = sort_revenues.slice(0, 3);
    console.log("top 3 instructors:", top_instructors);
  } catch (err) {
    console.log("Error while fetching data:", err);
  }
}

fetchData();
