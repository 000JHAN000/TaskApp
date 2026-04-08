package com.taskapp

import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Typeface
import android.view.View
import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.uimanager.annotations.ReactProp
import kotlin.math.abs

class AvatarView(context: ThemedReactContext) : View(context) {
    private var name: String = ""
    private var bgColor: Int = Color.GRAY
    private val paint = Paint(Paint.ANTI_ALIAS_FLAG)
    private val textPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = Color.WHITE
        textAlign = Paint.Align.CENTER
        typeface = Typeface.DEFAULT_BOLD
    }

    fun setName(newName: String) {
        this.name = newName
        this.bgColor = generateColor(newName)
        invalidate()
    }

    private fun generateColor(name: String): Int {
        if (name.isEmpty()) return Color.GRAY
        var hash = 0
        for (char in name) {
            hash = char.code + (hash shl 5) - hash
        }
        val hue = (abs(hash) % 360).toFloat()
        return Color.HSVToColor(floatArrayOf(hue, 0.65f, 0.8f))
    }

    private fun getInitials(name: String): String {
        if (name.isEmpty()) return ""
        val words = name.trim().split("\\s+".toRegex())
        if (words.size == 1) return words[0].take(2).uppercase()
        return (words.first().take(1) + words.last().take(1)).uppercase()
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val radius = width.coerceAtMost(height) / 2f
        val cx = width / 2f
        val cy = height / 2f
        paint.color = bgColor
        canvas.drawCircle(cx, cy, radius, paint)
        val initials = getInitials(name)
        textPaint.textSize = radius * 0.8f
        val textHeight = textPaint.descent() - textPaint.ascent()
        val textOffset = (textHeight / 2) - textPaint.descent()
        canvas.drawText(initials, cx, cy + textOffset, textPaint)
    }
}

class AvatarViewManager : SimpleViewManager<AvatarView>() {
    override fun getName() = "AvatarView"

    override fun createViewInstance(reactContext: ThemedReactContext): AvatarView {
        return AvatarView(reactContext)
    }

    @ReactProp(name = "name")
    fun setName(view: AvatarView, name: String?) {
        view.setName(name ?: "")
    }
}
