<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nama   = htmlspecialchars($_POST['nama']);
    $email  = htmlspecialchars($_POST['email']);
    $pesan  = htmlspecialchars($_POST['pesan']);

    // Simpan ke file
    $data = "$nama | $email | $pesan\n";
    file_put_contents("pengaduan.txt", $data, FILE_APPEND);

    // Atau kirim email
    // mail("shelterpbb@gmail.com", "Pengaduan Warga", $data);

    echo "<script>alert('Pengaduan berhasil dikirim!'); window.location.href='index.html';</script>";
}
?>
