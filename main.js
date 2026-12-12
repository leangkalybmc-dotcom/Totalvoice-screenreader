package com.totalvoice.screenreader

import android.app.Activity
import android.os.Bundle
import android.speech.tts.TextToSpeech
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import java.util.Locale

class MainActivity : Activity(), TextToSpeech.OnInitListener {

    private lateinit var tts: TextToSpeech
    private lateinit var inputText: EditText

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        tts = TextToSpeech(this, this)

        val layout = LinearLayout(this)
        layout.orientation = LinearLayout.VERTICAL
        layout.setPadding(24, 24, 24, 24)

        inputText = EditText(this)
        inputText.hint = "បញ្ចូលអក្សរភាសាខ្មែរ"

        val speakButton = Button(this)
        speakButton.text = "អានជាសំឡេង"

        speakButton.setOnClickListener {
            val text = inputText.text.toString()
            if (text.isNotBlank()) {
                tts.speak(
                    text,
                    TextToSpeech.QUEUE_FLUSH,
                    null,
                    "khmer_speech"
                )
            }
        }

        layout.addView(inputText)
        layout.addView(speakButton)

        setContentView(layout)
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {
            tts.language = Locale("km", "KH")
        }
    }

    override fun onDestroy() {
        tts.stop()
        tts.shutdown()
        super.onDestroy()
    }
}
