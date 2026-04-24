package com.example.kipoapps.Pertemuan3

import android.content.Intent
import android.os.Bundle
import android.widget.Toast
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import com.example.kipoapps.Pertemuan3.Pertemuan4.DashboardActivity
import com.example.kipoapps.databinding.ActivityThirdBinding

class ThirdActivity : AppCompatActivity() {

    // 1. Inisialisasi View Binding
    private lateinit var binding: ActivityThirdBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // 2. Mengaktifkan fitur Edge-to-Edge agar gradient menyatu dengan Status Bar
        enableEdgeToEdge()

        // 3. Setup Binding
        binding = ActivityThirdBinding.inflate(layoutInflater)
        setContentView(binding.root)

        // 4. Mengatur Insets agar UI tetap rapi di bawah sistem bar
        ViewCompat.setOnApplyWindowInsetsListener(binding.main) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }

        // 5. Logika Klik Tombol Login
        binding.btnLogin.setOnClickListener {
            val username = binding.etUsername.text.toString().trim()
            val password = binding.etPassword.text.toString().trim()

            // Validasi input sederhana
            if (username.isNotEmpty() && password.isNotEmpty()) {

                // Jika berhasil, pindah ke DashboardActivity
                val intent = Intent(this, DashboardActivity::class.java)
                startActivity(intent)

                // Pesan selamat datang
                Toast.makeText(this, "Welcome to Mata Cantik Travel!", Toast.LENGTH_SHORT).show()

                // Tutup halaman login agar tidak bisa di-back
                finish()

            } else {
                // Tampilkan error jika kosong
                if (username.isEmpty()) binding.etUsername.error = "Masukkan Username/Email"
                if (password.isEmpty()) binding.etPassword.error = "Masukkan Password"

                Toast.makeText(this, "Harap isi semua kolom!", Toast.LENGTH_SHORT).show()
            }
        }
    }
}