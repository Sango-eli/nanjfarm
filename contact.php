<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $to = "sangoelisha12@gmail.com";
    $from = filter_var($_POST["email"], FILTER_SANITIZE_EMAIL);
    $message = htmlspecialchars($_POST["message"]);
    $subject = "Message from Nanj Farm Website";
    $headers = "From: $from\r\nReply-To: $from\r\nContent-Type: text/plain; charset=UTF-8\r\n";

    if (mail($to, $subject, $message, $headers)) {
        echo "<p>Thank you! Your message has been sent.</p>";
    } else {
        echo "<p>Sorry, there was a problem sending your message.</p>";
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Contact Nanj Farm</title>
</head>
<body>
    <link rel="stylesheet" href="style.css">
    <form method="POST" action="" class="contact-form">
        <input type="email" name="email" placeholder="Your email address" required class="contact-input">
        <textarea name="message" placeholder="Type your message here" required class="contact-input contact-textarea"></textarea>
        <button type="submit" class="contact-btn">Send to Nanj Farm</button>
    </form>
</body>
</html>
