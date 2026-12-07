import 'package:flutter/material.dart';

abstract final class AppColors {
  static const Color bgPrimary   = Color(0xFFFAF7F0); // warm paper ivory
  static const Color bgSecondary = Color(0xFFF5EFDE); // slightly richer cream
  static const Color bgTertiary  = Color(0xFFEDE5D0); // warm linen

  static const Color glassWhite  = Color(0xBFFFFFFF); // 75% white
  static const Color glassCream  = Color(0xCCFAF7F0); // 80% ivory
  static const Color glassBorder = Color(0x35C9A84C); // 21% gold

  static const Color gold        = Color(0xFFC9A84C);
  static const Color goldLight   = Color(0xFFFFD97D);
  static const Color goldBright  = Color(0xFFFFD700);
  static const Color goldDark    = Color(0xFF8B6914);
  static const Color goldRose    = Color(0xFFB8860B);

  static const Color textPrimary   = Color(0xFF1A0A03); // very dark warm brown
  static const Color textSecondary = Color(0xFF4A1520); // deep maroon
  static const Color textGold      = Color(0xFF8B6914); // readable gold
  static const Color textMuted     = Color(0xFF8A7A6A); // warm grey

  static const Color maroon     = Color(0xFF6B1F2A);
  static const Color burgundy   = Color(0xFF7A1A3A);
  static const Color roseGold   = Color(0xFFB76E79);
  static const Color cream      = Color(0xFFF5E6C8);

  static final List<BoxShadow> cardShadow = [
    BoxShadow(color: const Color(0x18C9A84C), blurRadius: 40, offset: const Offset(0, 12)),
    BoxShadow(color: const Color(0x0A1A0A03), blurRadius: 20, offset: const Offset(0, 4)),
  ];

  static final List<BoxShadow> glowGold = [
    BoxShadow(color: gold.withValues(alpha: 0.35), blurRadius: 30, spreadRadius: -4),
    BoxShadow(color: gold.withValues(alpha: 0.12), blurRadius: 60),
  ];

  static const LinearGradient goldGradient = LinearGradient(
    colors: [goldDark, gold, goldLight, goldBright, gold, goldDark],
    stops: [0.0, 0.2, 0.45, 0.6, 0.8, 1.0],
  );

  static const LinearGradient bgGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [bgPrimary, bgSecondary, bgPrimary],
  );

  static const RadialGradient goldRadialGlow = RadialGradient(
    colors: [Color(0x30C9A84C), Color(0x00C9A84C)],
    radius: 0.8,
  );
}
