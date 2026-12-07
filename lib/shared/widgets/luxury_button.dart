import 'package:flutter/material.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';

enum LuxuryButtonVariant { gold, ghost, maroon }

class LuxuryButton extends StatefulWidget {
  const LuxuryButton({
    super.key,
    required this.label,
    required this.onTap,
    this.icon,
    this.variant = LuxuryButtonVariant.gold,
    this.small = false,
    this.fullWidth = false,
    this.loading = false,
  });

  final String label;
  final VoidCallback? onTap;
  final IconData? icon;
  final LuxuryButtonVariant variant;
  final bool small;
  final bool fullWidth;
  final bool loading;

  @override
  State<LuxuryButton> createState() => _LuxuryButtonState();
}

class _LuxuryButtonState extends State<LuxuryButton>
    with SingleTickerProviderStateMixin {
  late final AnimationController _ctrl = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 180),
  );
  late final Animation<double> _scale =
      Tween<double>(begin: 1, end: 0.97).animate(
    CurvedAnimation(parent: _ctrl, curve: Curves.easeOut),
  );

  Decoration get _decoration {
    switch (widget.variant) {
      case LuxuryButtonVariant.gold:
        return BoxDecoration(
          gradient: const LinearGradient(
            colors: [AppColors.goldDark, AppColors.gold, AppColors.goldLight],
            begin: Alignment.centerLeft,
            end: Alignment.centerRight,
          ),
          borderRadius: BorderRadius.circular(100),
          boxShadow: [
            BoxShadow(
              color: AppColors.gold.withValues(alpha: 0.4),
              blurRadius: 16,
              offset: const Offset(0, 6),
            ),
          ],
        );
      case LuxuryButtonVariant.ghost:
        return BoxDecoration(
          color: Colors.white.withValues(alpha: 0.6),
          borderRadius: BorderRadius.circular(100),
          border: Border.all(
            color: AppColors.gold.withValues(alpha: 0.4),
          ),
        );
      case LuxuryButtonVariant.maroon:
        return BoxDecoration(
          gradient: const LinearGradient(
            colors: [Color(0xFF3D0D18), AppColors.maroon, AppColors.burgundy],
            begin: Alignment.centerLeft,
            end: Alignment.centerRight,
          ),
          borderRadius: BorderRadius.circular(100),
          border: Border.all(
            color: AppColors.gold.withValues(alpha: 0.25),
          ),
        );
    }
  }

  Color get _textColor {
    switch (widget.variant) {
      case LuxuryButtonVariant.gold:   return const Color(0xFF1a0e03);
      case LuxuryButtonVariant.ghost:  return AppColors.goldDark;
      case LuxuryButtonVariant.maroon: return AppColors.cream;
    }
  }

  @override
  void dispose() {
    _ctrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final h = widget.small ? 40.0 : 50.0;
    final px = widget.small ? 20.0 : 28.0;

    return GestureDetector(
      onTapDown: (_) => _ctrl.forward(),
      onTapUp: (_) {
        _ctrl.reverse();
        widget.onTap?.call();
      },
      onTapCancel: () => _ctrl.reverse(),
      child: AnimatedBuilder(
        animation: _scale,
        builder: (_, child) => Transform.scale(
          scale: _scale.value,
          child: child,
        ),
        child: Container(
          height: h,
          width: widget.fullWidth ? double.infinity : null,
          padding: EdgeInsets.symmetric(horizontal: px),
          decoration: _decoration,
          child: Row(
            mainAxisSize: widget.fullWidth ? MainAxisSize.max : MainAxisSize.min,
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              if (widget.loading)
                SizedBox(
                  width: 16, height: 16,
                  child: CircularProgressIndicator(
                    strokeWidth: 1.5,
                    color: _textColor,
                  ),
                )
              else ...[
                if (widget.icon != null) ...[
                  Icon(widget.icon, size: widget.small ? 14 : 16, color: _textColor),
                  const SizedBox(width: 8),
                ],
                Text(
                  widget.label.toUpperCase(),
                  style: AppTextStyles.buttonText.copyWith(
                    color: _textColor,
                    fontSize: widget.small ? 10 : 12,
                  ),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
