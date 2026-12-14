
$(document).ready(function () {

    // ADD BUTTON
    $("#addBtn").click(function () {

        let firstName = $("#firstName").val().trim();
        let lastName = $("#lastName").val().trim();
        let bgColor = $("#bgColor").val().trim();
        let textSize = $("#textSize").val();

        // Check empty fields
        if (firstName === "" || lastName === "" ||
            bgColor === "" || textSize === "") {

            alert("Please fill all fields");
            return;
        }

        // Validate hexadecimal color
        if (!/^#[0-9A-Fa-f]{6}$/.test(bgColor)) {
            alert("Enter a valid hex color");
            return;
        }

        // Create new row
        let row = $("<tr></tr>");

        row.css({
            "background-color": bgColor,
            "font-size": textSize
        });

        row.append(`    
            <td>
                <input type="checkbox" class="rowCheck">
            </td>

            <td>${$("<div>").text(firstName).html()}</td>

            <td>${$("<div>").text(lastName).html()}</td>

            <td>${bgColor}</td>

            <td>${textSize}</td>

            <td>
                <button class="btn btn-warning btn-sm editBtn">
                    Edit
                </button>

                <button class="btn btn-danger btn-sm deleteBtn">
                    Delete
                </button>
            </td>
        `);

        // Add row with fade-in effect
        $("#tableBody").append(row);

        row.hide().fadeIn(500);

        // Clear input fields
        $("#firstName, #lastName, #bgColor").val("");
        $("#textSize").val("");


        // DELETE BUTTON
        $("#tableBody").on("click", ".deleteBtn", function () {

            // Get the current row
            let row = $(this).closest("tr");

            // Remove row with fade-out effect
            row.fadeOut(500, function () {
                $(this).remove();
            });

        });


    });

});
