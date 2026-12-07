import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'app_colors.dart';

abstract final class AppTextStyles {
  static TextStyle display({
    double size = 48,
    FontWeight weight = FontWeight.w300,
    Color color = AppColors.textPrimary,
    double? letterSpacing,
    FontStyle style = FontStyle.normal,
  }) =>
      GoogleFonts.cormorantGaramond(
        fontSize: size,
        fontWeight: weight,
        color: color,
        letterSpacing: letterSpacing,
        fontStyle: style,
      );

  static TextStyle script({
    double size = 48,
    Color color = AppColors.gold,
    double letterSpacing = 0,
  }) =>
      GoogleFonts.greatVibes(
        fontSize: size,
        color: color,
        letterSpacing: letterSpacing,
      );

  static TextStyle ui({
    double size = 14,
    FontWeight weight = FontWeight.w400,
    Color color = AppColors.textSecondary,
    double letterSpacing = 0,
  }) =>
      GoogleFonts.dmSans(
        fontSize: size,
        fontWeight: weight,
        color: color,
        letterSpacing: letterSpacing,
      );

  static TextStyle punjabi({
    double size = 20,
    FontWeight weight = FontWeight.w400,
    Color color = AppColors.gold,
    double? letterSpacing,
  }) =>
      GoogleFonts.notoSerifGurmukhi(
        fontSize: size,
        fontWeight: weight,
        color: color,
        letterSpacing: letterSpacing,
      );

  static final TextStyle heroName = script(size: 56, color: AppColors.gold);
  static final TextStyle heroBless = display(
    size: 16,
    weight: FontWeight.w300,
    color: AppColors.textSecondary,
    letterSpacing: 1.5,
    style: FontStyle.italic,
  );
  static final TextStyle ikOnkar = punjabi(size: 64, color: AppColors.gold);
  static final TextStyle sectionTitle = display(size: 38, weight: FontWeight.w300);
  static final TextStyle cardTitle = display(size: 22, weight: FontWeight.w400);
  static final TextStyle body = ui(size: 14, color: AppColors.textMuted);
  static final TextStyle label = ui(
    size: 11,
    weight: FontWeight.w500,
    color: AppColors.textGold,
    letterSpacing: 2.0,
  );
  static final TextStyle caption = ui(size: 12, color: AppColors.textMuted);
  static final TextStyle buttonText = ui(
    size: 12,
    weight: FontWeight.w500,
    color: AppColors.textPrimary,
    letterSpacing: 1.8,
  );
}
